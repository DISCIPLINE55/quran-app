#!/bin/bash

# Ass-haabul-Qur'an React Native App Deployment Script
# This script helps build and prepare the app for app store deployment

echo "🕌 Ass-haabul-Qur'an Deployment Script"
echo "======================================"

# Function to display colored output
print_status() {
    echo -e "\e[32m✓ $1\e[0m"
}

print_error() {
    echo -e "\e[31m✗ $1\e[0m"
}

print_info() {
    echo -e "\e[34mℹ $1\e[0m"
}

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    print_error "Please run this script from the project root directory"
    exit 1
fi

print_info "Checking environment..."

# Check Node.js version
NODE_VERSION=$(node --version)
print_status "Node.js version: $NODE_VERSION"

# Check React Native CLI
if ! command -v npx &> /dev/null; then
    print_error "npx is not installed. Please install Node.js"
    exit 1
fi

# Clean previous builds
print_info "Cleaning previous builds..."
rm -rf node_modules
rm -rf android/build
rm -rf android/app/build
rm -rf ios/build
rm -f yarn.lock
rm -f package-lock.json

print_status "Previous builds cleaned"

# Install dependencies
print_info "Installing dependencies..."
npm install

print_status "Dependencies installed"

# TypeScript check
print_info "Running TypeScript check..."
npm run type-check

print_status "TypeScript check completed"

# Run tests
print_info "Running tests..."
npm test -- --watchAll=false

print_status "Tests completed"

# Lint code
print_info "Linting code..."
npm run lint

print_status "Linting completed"

# Ask user what they want to build
echo ""
echo "What would you like to build?"
echo "1) Android APK (Debug)"
echo "2) Android APK (Release)"
echo "3) Android Bundle (Release)"
echo "4) iOS (Development)"
echo "5) iOS (Release)"
echo "6) Both Android and iOS"

read -p "Enter your choice (1-6): " choice

case $choice in
    1)
        print_info "Building Android APK (Debug)..."
        cd android
        ./gradlew assembleDebug
        cd ..
        print_status "Android Debug APK built successfully!"
        print_info "APK location: android/app/build/outputs/apk/debug/app-debug.apk"
        ;;
    2)
        print_info "Building Android APK (Release)..."
        cd android
        ./gradlew assembleRelease
        cd ..
        print_status "Android Release APK built successfully!"
        print_info "APK location: android/app/build/outputs/apk/release/app-release.apk"
        ;;
    3)
        print_info "Building Android Bundle (Release)..."
        cd android
        ./gradlew bundleRelease
        cd ..
        print_status "Android Release Bundle built successfully!"
        print_info "Bundle location: android/app/build/outputs/bundle/release/app-release.aab"
        ;;
    4)
        print_info "Building iOS (Development)..."
        npx react-native run-ios --configuration Debug
        print_status "iOS Development build completed!"
        ;;
    5)
        print_info "Building iOS (Release)..."
        npx react-native run-ios --configuration Release
        print_status "iOS Release build completed!"
        ;;
    6)
        print_info "Building both Android and iOS..."
        
        # Android Bundle
        print_info "Building Android Bundle..."
        cd android
        ./gradlew bundleRelease
        cd ..
        
        # iOS Release
        print_info "Building iOS Release..."
        npx react-native run-ios --configuration Release
        
        print_status "Both Android and iOS builds completed!"
        print_info "Android Bundle: android/app/build/outputs/bundle/release/app-release.aab"
        ;;
    *)
        print_error "Invalid choice. Exiting..."
        exit 1
        ;;
esac

echo ""
print_status "Deployment process completed!"
echo ""
print_info "Next steps:"
echo "• For Android: Upload the APK/Bundle to Google Play Console"
echo "• For iOS: Open Xcode and archive the project, then upload to App Store Connect"
echo "• Make sure to test the app thoroughly before submitting to stores"
echo "• Update version numbers in package.json and platform-specific files"
echo ""
echo "📱 May Allah bless this Islamic learning app!"
echo "🤲 Jazakallah khair for contributing to Islamic education"
