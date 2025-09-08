import { icons } from '@/constants/icons'
import { useAuth } from '@/Context/AuthContext'
import { Link, Redirect } from 'expo-router'
import React, { useState } from 'react'
import { Image, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native'

export default function SignIn() {
    const { session, signin } = useAuth()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleSubmit = async () => {
        signin({ email, password })
    }

    if (session) return <Redirect href="/(tabs)" />

    return (
        <KeyboardAvoidingView 
            className="flex-1 bg-primary" 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            {/* Background Gradient Overlay */}
            <View className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-800/30" />
            
            {/* Floating Elements for Visual Interest */}
            <View className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
            <View className="absolute top-40 right-8 w-24 h-24 bg-blue-400/20 rounded-full blur-2xl" />
            <View className="absolute bottom-32 left-6 w-40 h-40 bg-purple-500/15 rounded-full blur-3xl" />

            <ScrollView 
                className="flex-1 px-6" 
                contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
                showsVerticalScrollIndicator={false}
            >
                {/* Main Login Container */}
                <View className="items-center mb-8">
                    
                    {/* Logo Container with Glassmorphism */}
                    <View className="bg-white/15 backdrop-blur-xl rounded-3xl p-8 mb-8 shadow-2xl  border-white/20">
                        {/* Replace this with your actual logo */}
                        <View className="w-20 h-20 bg-white/20 rounded-2xl items-center justify-center border border-white/30">
                            <Image source={icons.logo} className="w-12 h-10" />
                        </View>
                    </View>

                    {/* Welcome Text */}
                    <Text className="text-white text-3xl font-bold mb-2 text-center">
                        Welcome Back
                    </Text>
                    <Text className="text-white/70 text-lg text-center mb-8">
                        Sign in to continue your journey
                    </Text>
                </View>

                {/* Login Form with Enhanced Glassmorphism */}
                <View className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 mx-2">
                    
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
                    <View className="mb-8">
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
                    </View>

                    {/* Forgot Password Link */}
                    <TouchableOpacity className="self-end mb-8">
                        <Text className="text-white/80 font-medium text-base underline">
                            Forgot Password?
                        </Text>
                    </TouchableOpacity>

                    {/* Login Button with Enhanced Glassmorphism */}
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
                            Sign In
                        </Text>
                    </TouchableOpacity>

                    {/* Divider */}
                    <View className="flex-row items-center mb-6">
                        <View className="flex-1 h-px bg-white/20" />
                        <Text className="mx-4 text-white/60 font-medium">or</Text>
                        <View className="flex-1 h-px bg-white/20" />
                    </View>

                    {/* Social Login Button (Optional) */}
                    <TouchableOpacity className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl py-4 mb-6 flex-row items-center justify-center">
                        <Text className="text-white font-semibold text-lg ml-3">Continue with Google</Text>
                    </TouchableOpacity>

                    {/* Sign Up Link */}
                    <View className="flex-row justify-center">
                        <Text className="text-white/70 text-lg">Don't have an account? </Text>
                        <Link href="/SignUp" asChild>
                            <TouchableOpacity>
                                <Text className="text-white font-bold text-lg underline">
                                    Sign Up
                                </Text>
                            </TouchableOpacity>
                        </Link>
                    </View>
                </View>

                {/* Bottom Spacing */}
                <View className="h-8" />
            </ScrollView>
        </KeyboardAvoidingView>
    )
}