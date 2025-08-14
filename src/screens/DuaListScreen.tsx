import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

import { colors, fonts, spacing, shadows } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import { duas } from '../data/duas';
import { Dua } from '../types';

const DuaListScreen: React.FC = () => {
  const navigation = useNavigation();
  const { isDarkMode } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const themeStyles = {
    backgroundColor: isDarkMode ? colors.dark.background : colors.light.background,
    textColor: isDarkMode ? colors.dark.text : colors.light.text,
    cardColor: isDarkMode ? colors.dark.card : colors.light.card,
  };

  const categories = ['All', ...Array.from(new Set(duas.map(dua => dua.category).filter(Boolean)))];

  const filteredDuas = duas.filter(dua => {
    const matchesSearch = dua.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         dua.translation.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || dua.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const renderDuaCard = ({ item }: { item: Dua }) => (
    <TouchableOpacity
      style={[styles.duaCard, { backgroundColor: themeStyles.cardColor }, shadows.small]}
      onPress={() => navigation.navigate('DuaDetail', { duaId: item.id } as never)}
    >
      <View style={styles.duaHeader}>
        <Text style={[styles.duaTitle, { color: themeStyles.textColor }]} numberOfLines={1}>
          {item.title}
        </Text>
        <Icon name="bookmark-border" size={20} color={colors.primary} />
      </View>
      
      <Text style={[styles.duaArabic, { color: themeStyles.textColor }]} numberOfLines={2}>
        {item.arabic}
      </Text>
      
      <Text style={[styles.duaTranslation, { color: colors.light.textSecondary }]} numberOfLines={2}>
        {item.translation}
      </Text>
      
      <View style={styles.duaFooter}>
        {item.category && (
          <View style={[styles.categoryTag, { backgroundColor: colors.primary + '20' }]}>
            <Text style={[styles.categoryText, { color: colors.primary }]}>
              {item.category}
            </Text>
          </View>
        )}
        <Text style={[styles.duaReference, { color: colors.light.textSecondary }]}>
          {item.reference}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const renderCategoryFilter = ({ item }: { item: string }) => (
    <TouchableOpacity
      style={[
        styles.categoryFilterButton,
        {
          backgroundColor: selectedCategory === item ? colors.primary : themeStyles.cardColor,
          borderColor: colors.primary,
        },
      ]}
      onPress={() => setSelectedCategory(item)}
    >
      <Text
        style={[
          styles.categoryFilterText,
          {
            color: selectedCategory === item ? 'white' : themeStyles.textColor,
          },
        ]}
      >
        {item}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeStyles.backgroundColor }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.primary }]}>
        <Text style={styles.headerTitle}>Daily Duas</Text>
        <Text style={styles.headerSubtitle}>Authentic Supplications</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={[styles.searchBar, { backgroundColor: themeStyles.cardColor }, shadows.small]}>
          <Icon name="search" size={24} color={colors.light.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: themeStyles.textColor }]}
            placeholder="Search duas..."
            placeholderTextColor={colors.light.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Category Filters */}
      <FlatList
        data={categories}
        renderItem={renderCategoryFilter}
        keyExtractor={(item) => item}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryFilters}
        contentContainerStyle={styles.categoryFiltersContent}
      />

      {/* Duas List */}
      <FlatList
        data={filteredDuas}
        renderItem={renderDuaCard}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
      />

      {/* Stats Footer */}
      <View style={[styles.statsFooter, { backgroundColor: themeStyles.cardColor }]}>
        <Text style={[styles.statsText, { color: themeStyles.textColor }]}>
          Showing {filteredDuas.length} of {duas.length} duas
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: spacing.lg,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: fonts.bold,
    color: 'white',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  searchContainer: {
    padding: spacing.md,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: spacing.sm,
    fontSize: 16,
    fontFamily: fonts.regular,
  },
  categoryFilters: {
    maxHeight: 60,
  },
  categoryFiltersContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
  },
  categoryFilterButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    marginRight: spacing.sm,
    borderWidth: 1,
  },
  categoryFilterText: {
    fontSize: 14,
    fontFamily: fonts.medium,
  },
  listContainer: {
    padding: spacing.md,
  },
  duaCard: {
    padding: spacing.lg,
    borderRadius: 16,
    marginBottom: spacing.sm,
  },
  duaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  duaTitle: {
    fontSize: 18,
    fontFamily: fonts.semibold,
    flex: 1,
  },
  duaArabic: {
    fontSize: 20,
    fontFamily: fonts.arabic,
    textAlign: 'right',
    lineHeight: 30,
    marginBottom: spacing.sm,
  },
  duaTranslation: {
    fontSize: 16,
    fontFamily: fonts.regular,
    lineHeight: 22,
    marginBottom: spacing.md,
  },
  duaFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryTag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 12,
    fontFamily: fonts.medium,
  },
  duaReference: {
    fontSize: 12,
    fontFamily: fonts.regular,
    fontStyle: 'italic',
  },
  statsFooter: {
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.light.border,
  },
  statsText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    textAlign: 'center',
  },
});

export default DuaListScreen;

