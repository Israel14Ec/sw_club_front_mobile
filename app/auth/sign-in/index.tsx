import { Alert, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import ErrorMessage from '@/components/utils/ErrorMessage';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleAlertIcon } from 'lucide-react-native';
import { Controller, useForm } from "react-hook-form";
import { Text, View } from 'react-native';
import { FormSchema, FormValues, defaultValues } from "../../../src/features/auth/sign-in/form/sign-in.form";
const SignIn = () => {

  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues
  })

  const onSubmit = async (data: FormValues) => {
    console.log(JSON.stringify(data, null, 2))
  }

  return (
    <Card>
      <CardHeader className=' flex flex-row gap-5'>
        <View className=' bg-blue-50 p-3 rounded-lg border-2 border-blue-500 flex items-center justify-center'>
          <EvilIcons name="lock" size={30} color="#2563eb"/>
        </View>
        <View>
          <CardTitle className=' text-xl'>Acceso Administrador</CardTitle>
          <CardDescription>Ingrese sus crendenciales para continuar</CardDescription>
        </View>
      </CardHeader>
      <CardContent>

        <Alert 
          className=' flex bg-red-50' 
          variant='destructive' icon={CircleAlertIcon}>
          <AlertTitle>Por favor complete todos los campos</AlertTitle>
        </Alert>

        {/** FORMULARIO */}
        <View className=' py-3'>
          <Label className=' uppercase text-white'>Correo electrónico</Label>
          <Controller 
            control={form.control}
            name='email'
            render={({field}) => (
              <Input 
                placeholder='admin@swclub.com'
                textContentType='emailAddress'
                keyboardType='email-address'
                autoComplete='email'
                value={field.value}
                onChangeText={field.onChange}
              />
            )}
          />
          <ErrorMessage error={form.formState.errors.email}/>
        </View>
        
        <View className=' py-3'>
          <Label className=' uppercase text-white'>Contraseña</Label>
          <Controller 
            control={form.control}
            name='password'
            render={({field}) => (
              <Input 
                placeholder='*****'
                textContentType='password'
                secureTextEntry
                autoCapitalize='none'
                value={field.value}
                onChangeText={field.onChange}
              />
            )}
          />
          <ErrorMessage error={form.formState.errors.password}/>
        </View>

 
        <Button 
          onPress={form.handleSubmit(onSubmit)} 
          style={{backgroundColor: '#06B6D4'}}
        >
          <Text className=' text-white text-lg font-semibold'>Iniciar sesión</Text>
        </Button>
  
      </CardContent>
    </Card>
  )
}

export default SignIn