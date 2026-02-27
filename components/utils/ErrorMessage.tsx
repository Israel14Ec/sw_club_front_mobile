import { FieldError } from 'react-hook-form'
import { Text, View } from 'react-native'

interface Props {
    error?: FieldError
}

const ErrorMessage = ({
    error
} : Props) => {

    if(!error?.message) return null;
  return (
    <View>
      <Text className=' text-red-500 text-sm'> { error.message } </Text>
    </View>
  )
}

export default ErrorMessage