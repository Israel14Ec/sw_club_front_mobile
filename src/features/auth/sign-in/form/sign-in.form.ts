import z from "zod"

export const FormSchema = z.object({
    email: z.email("Ingrese un correo válido"),
    password: z.string().min(1, {message: "Ingrese la contraseña"})
})

export type FormValues = z.infer<typeof FormSchema>

export const defaultValues : FormValues = {
    email: "",
    password: ""
}

