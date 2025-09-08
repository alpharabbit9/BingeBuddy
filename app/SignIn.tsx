import { useAuth } from '@/Context/AuthContext'
import { Redirect } from 'expo-router'
import React, { useState } from 'react'
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native'

export default function SignIn() {
  const { session, signin } = useAuth()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = async () => {
    signin({ email, password })
  }

  if (session) return <Redirect href="/(tabs)" />

  return (
    <ScrollView className="flex-1 bg-white px-6 py-10">
      {/* Email */}
      <Text className="text-gray-700 mb-2">Email</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="you@example.com"
        keyboardType="email-address"
        className="border border-gray-300 rounded-xl px-4 py-3 mb-4 text-gray-800"
      />

      {/* Password */}
      <Text className="text-gray-700 mb-2">Password</Text>
      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder="••••••••"
        secureTextEntry
        className="border border-gray-300 rounded-xl px-4 py-3 mb-6 text-gray-800"
      />

      {/* Login Button */}
      <TouchableOpacity
        onPress={handleSubmit}
        className="bg-blue-600 rounded-xl py-4 mb-6"
      >
        <Text className="text-center text-white text-lg font-semibold">
          Login
        </Text>
      </TouchableOpacity>

      {/* Sign Up Redirect */}
      <View className="flex-row justify-center">
        <Text className="text-gray-600">Need an account? </Text>
        <TouchableOpacity>
          <Text className="text-blue-600 font-semibold">Sign Up</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}
