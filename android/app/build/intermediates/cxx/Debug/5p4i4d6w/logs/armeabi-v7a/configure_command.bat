@echo off
"C:\\Users\\Prathibha\\AppData\\Local\\Android\\Sdk\\cmake\\3.22.1\\bin\\cmake.exe" ^
  "-HC:\\Users\\Prathibha\\OneDrive\\Desktop\\React Native\\InstaLite\\node_modules\\react-native\\ReactAndroid\\cmake-utils\\default-app-setup" ^
  "-DCMAKE_SYSTEM_NAME=Android" ^
  "-DCMAKE_EXPORT_COMPILE_COMMANDS=ON" ^
  "-DCMAKE_SYSTEM_VERSION=24" ^
  "-DANDROID_PLATFORM=android-24" ^
  "-DANDROID_ABI=armeabi-v7a" ^
  "-DCMAKE_ANDROID_ARCH_ABI=armeabi-v7a" ^
  "-DANDROID_NDK=C:\\Users\\Prathibha\\AppData\\Local\\Android\\Sdk\\ndk\\27.1.12297006" ^
  "-DCMAKE_ANDROID_NDK=C:\\Users\\Prathibha\\AppData\\Local\\Android\\Sdk\\ndk\\27.1.12297006" ^
  "-DCMAKE_TOOLCHAIN_FILE=C:\\Users\\Prathibha\\AppData\\Local\\Android\\Sdk\\ndk\\27.1.12297006\\build\\cmake\\android.toolchain.cmake" ^
  "-DCMAKE_MAKE_PROGRAM=C:\\Users\\Prathibha\\AppData\\Local\\Android\\Sdk\\cmake\\3.22.1\\bin\\ninja.exe" ^
  "-DCMAKE_LIBRARY_OUTPUT_DIRECTORY=C:\\Users\\Prathibha\\OneDrive\\Desktop\\React Native\\InstaLite\\android\\app\\build\\intermediates\\cxx\\Debug\\5p4i4d6w\\obj\\armeabi-v7a" ^
  "-DCMAKE_RUNTIME_OUTPUT_DIRECTORY=C:\\Users\\Prathibha\\OneDrive\\Desktop\\React Native\\InstaLite\\android\\app\\build\\intermediates\\cxx\\Debug\\5p4i4d6w\\obj\\armeabi-v7a" ^
  "-DCMAKE_BUILD_TYPE=Debug" ^
  "-DCMAKE_FIND_ROOT_PATH=C:\\Users\\Prathibha\\OneDrive\\Desktop\\React Native\\InstaLite\\android\\app\\.cxx\\Debug\\5p4i4d6w\\prefab\\armeabi-v7a\\prefab" ^
  "-BC:\\Users\\Prathibha\\OneDrive\\Desktop\\React Native\\InstaLite\\android\\app\\.cxx\\Debug\\5p4i4d6w\\armeabi-v7a" ^
  -GNinja ^
  "-DPROJECT_BUILD_DIR=C:\\Users\\Prathibha\\OneDrive\\Desktop\\React Native\\InstaLite\\android\\app\\build" ^
  "-DPROJECT_ROOT_DIR=C:\\Users\\Prathibha\\OneDrive\\Desktop\\React Native\\InstaLite\\android" ^
  "-DREACT_ANDROID_DIR=C:\\Users\\Prathibha\\OneDrive\\Desktop\\React Native\\InstaLite\\node_modules\\react-native\\ReactAndroid" ^
  "-DANDROID_STL=c++_shared" ^
  "-DANDROID_SUPPORT_FLEXIBLE_PAGE_SIZES=ON"
