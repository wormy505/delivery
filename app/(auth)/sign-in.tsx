import { router } from 'expo-router'
import { View, Text, Button } from 'react-native'

const SignIn = () => {
  return (
    <View>
          <Text>Sign-In</Text>
          <Button title='Sign In' onPress={() => router.push('/(auth)/sign-up')}></Button>
    </View>
  )
}

export default SignIn