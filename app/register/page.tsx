'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'
import { Loader2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { useToast } from '@/hooks/use-toast'

const formSchema = z.object({
    name: z.string().min(1, '名前を入力してください'),
    email: z.string().email('有効なメールアドレスを入力してください').refine(
        (email) => email.endsWith('@gmail.com'),
        {
            message: 'Googleアカウント(@gmail.com)を入力してください',
        }
    ),
})

export default function RegisterPage() {
    const router = useRouter()
    const { toast } = useToast()
    const [isLoading, setIsLoading] = useState(false)

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: '',
            email: '',
        },
    })

    // Check if already registered
    useEffect(() => {
        const storedName = localStorage.getItem('ns_student_name')
        const storedEmail = localStorage.getItem('ns_student_email')
        if (storedName && storedEmail) {
            router.push('/')
        }
    }, [router])

    function onSubmit(values: z.infer<typeof formSchema>) {
        setIsLoading(true)
        // Simulate API call or processing
        setTimeout(() => {
            localStorage.setItem('ns_student_name', values.name)
            localStorage.setItem('ns_student_email', values.email)

            toast({
                title: "登録完了",
                description: "プロフィールを保存しました。",
            })

            router.push('/')
            setIsLoading(false)
        }, 1000)
    }

    return (
        <div className="container flex h-screen w-screen flex-col items-center justify-center">
            <Card className="w-[350px]">
                <CardHeader>
                    <CardTitle>プロフィール登録</CardTitle>
                    <CardDescription>
                        マッチングを開始する前に、お名前とGoogleアカウントを入力してください。
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>お名前</FormLabel>
                                        <FormControl>
                                            <Input placeholder="山田 太郎" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Googleアカウント</FormLabel>
                                        <FormControl>
                                            <Input placeholder="example@gmail.com" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="submit" className="w-full" disabled={isLoading}>
                                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                登録して開始
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    )
}
