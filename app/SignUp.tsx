import { icons } from "@/constants/icons";
import { useAuth } from "@/Context/AuthContext";
import { Link, Redirect } from "expo-router";
import React, { useState } from "react";
import { Image, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function SignUp() {
  const { session, signup } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    try {
      await signup({ email, password, name });
    } catch (err: any) {
      setError(err.message || "Error signing up");
    }
  };

  if (session) return <Redirect href="/(tabs)" />;

  return (
    <KeyboardAvoidingView 
      className="flex-1 bg-primary" 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Background Gradient Overlay */}
      <View className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-800/30" />
      
      {/* Floating Elements for Visual Interest */}
      <View className="absolute top-16 right-12 w-28 h-28 bg-white/10 rounded-full blur-3xl" />
      <View className="absolute top-40 left-8 w-20 h-20 bg-purple-400/20 rounded-full blur-2xl" />
      <View className="absolute bottom-24 right-6 w-36 h-36 bg-blue-500/15 rounded-full blur-3xl" />

      <ScrollView 
        className="flex-1 px-6" 
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
        showsVerticalScrollIndicator={false}
      >
        {/* Main SignUp Container */}
        <View className="items-center mt-10 mb-6">
          
          {/* Logo Container with Glassmorphism */}
          <View className="bg-white/15 backdrop-blur-xl rounded-3xl p-8 mb-6 shadow-2xl border border-white/20">
            {/* Replace this with your actual logo */}
            <View className="w-20 h-20 bg-white/20 rounded-2xl items-center justify-center border border-white/30">
              <Image source={icons.logo} className="w-12 h-10"/>
            </View>
          </View>

          {/* Welcome Text */}
          <Text className="text-white text-3xl font-bold mb-2 text-center">
            Create Account
          </Text>
          <Text className="text-white/70 text-lg text-center mb-8">
            Join us and start your journey
          </Text>
        </View>

        {/* SignUp Form with Enhanced Glassmorphism */}
        <View className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 mx-2">
          
          {/* Name Field */}
          <View className="mb-6">
            <Text className="text-white mb-3 font-semibold text-lg">Full Name</Text>
            <View className="bg-white/15 backdrop-blur-sm border border-white/30 rounded-2xl overflow-hidden shadow-lg">
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Your name"
                autoCapitalize="words"
                placeholderTextColor="rgba(255,255,255,0.6)"
                className="px-6 py-4 text-white text-lg"
              />
            </View>
          </View>

          {/* Email Field */}
          <View className="mb-6">
            <Text className="text-white mb-3 font-semibold text-lg">Email</Text>
            <View className="bg-white/15 backdrop-blur-sm border border-white/30 rounded-2xl overflow-hidden shadow-lg">
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="you@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                placeholderTextColor="rgba(255,255,255,0.6)"
                className="px-6 py-4 text-white text-lg"
              />
            </View>
          </View>

          {/* Password Field */}
          <View className="mb-6">
            <Text className="text-white mb-3 font-semibold text-lg">Password</Text>
            <View className="bg-white/15 backdrop-blur-sm border border-white/30 rounded-2xl overflow-hidden shadow-lg">
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                secureTextEntry
                placeholderTextColor="rgba(255,255,255,0.6)"
                className="px-6 py-4 text-white text-lg"
              />
            </View>
            <Text className="text-white/60 text-sm mt-2 ml-2">
              At least 8 characters with numbers and symbols
            </Text>
          </View>

          {/* Error Message */}
          {error ? (
            <View className="bg-red-500/20 backdrop-blur-sm border border-red-400/30 rounded-xl p-4 mb-6">
              <Text className="text-red-200 text-center font-medium">{error}</Text>
            </View>
          ) : null}

          {/* SignUp Button with Enhanced Glassmorphism */}
          <TouchableOpacity
            onPress={handleSubmit}
            className="bg-white/20 backdrop-blur-lg rounded-2xl py-5 mb-6 shadow-xl border border-white/30 active:scale-95 transition-transform"
            style={{
              shadowColor: '#fff',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 8
            }}
          >
            <Text className="text-center text-white text-xl font-bold">
              Create Account
            </Text>
          </TouchableOpacity>

          {/* Divider */}
          <View className="flex-row items-center mb-6">
            <View className="flex-1 h-px bg-white/20" />
            <Text className="mx-4 text-white/60 font-medium">or</Text>
            <View className="flex-1 h-px bg-white/20" />
          </View>

          {/* Social SignUp Button (Optional) */}
          <TouchableOpacity className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl py-4 mb-6 flex-row items-center justify-center">
            <Text className="text-white font-semibold text-lg ml-3">Continue with Google</Text>
          </TouchableOpacity>

          {/* Sign In Link */}
          <View className="flex-row justify-center">
            <Text className="text-white/70 text-lg">Already have an account? </Text>
            <Link href="/SignIn" asChild>
              <TouchableOpacity>
                <Text className="text-white font-bold text-lg underline">
                  Sign In
                </Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>

        {/* Terms and Privacy */}
        <View className="mt-6 px-4">
          <Text className="text-white/60 text-center text-sm leading-5">
            By creating an account, you agree to our{'\n'}
            <Text className="text-white/80 underline">Terms of Service</Text> and{' '}
            <Text className="text-white/80 underline">Privacy Policy</Text>
          </Text>
        </View>

        {/* Bottom Spacing */}
        <View className="h-8" />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}