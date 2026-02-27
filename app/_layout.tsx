import { View, Text } from 'react-native'
import "../global.css"
import { PortalHost } from '@rn-primitives/portal';
import { Slot } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

const layout = () => {
  return (
    <SafeAreaView className='flex-1' style={{backgroundColor: '#07070D'}} >
      <Slot />
      <PortalHost />
    </SafeAreaView>
  )
}

export default layout