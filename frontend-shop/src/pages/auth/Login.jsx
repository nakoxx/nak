import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuthStore } from '@/stores/authStore'
import { Button } from '@/components/ui/button'
import { Input }  from '@/components/ui/input'
import { Label }  from '@/components/ui/label'

const schema = z.object({
  email:    z.string().email('올바른 이메일을 입력하세요.'),
  password: z.string().min(1, '비밀번호를 입력하세요.'),
})

export default function Login() {
  const navigate  = useNavigate()
  const location  = useLocation()
  const login     = useAuthStore((s) => s.login)
  const [apiError, setApiError] = useState(null)

  const from = location.state?.from?.pathname ?? '/'

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
  })

  const onSubmit = async ({ email, password }) => {
    setApiError(null)
    try {
      await login(email, password)
      navigate(from, { replace: true })
    } catch (e) {
      setApiError(e.response?.data?.detail ?? '로그인에 실패했습니다.')
    }
  }

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm space-y-6">

        {/* 헤더 */}
        <div className="text-center space-y-1">
          <Link to="/" className="text-3xl font-black text-primary inline-block">NAK</Link>
          <p className="text-muted-foreground text-sm">회원 로그인</p>
        </div>

        {/* 폼 카드 */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm space-y-4">

          {apiError && (
            <div className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {apiError}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">이메일</Label>
              <Input
                id="email"
                type="email"
                placeholder="example@email.com"
                autoComplete="email"
                className="h-10"
                aria-invalid={!!errors.email}
                {...register('email')}
              />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">비밀번호</Label>
                <Link
                  to="/auth/forgot-password"
                  className="text-xs text-muted-foreground hover:text-primary transition-colors"
                >
                  비밀번호 찾기
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="비밀번호를 입력하세요"
                autoComplete="current-password"
                className="h-10"
                aria-invalid={!!errors.password}
                {...register('password')}
              />
              {errors.password && (
                <p className="text-xs text-destructive">{errors.password.message}</p>
              )}
            </div>

            <Button
              type="submit"
              size="xl"
              className="w-full mt-2"
              disabled={isSubmitting}
            >
              {isSubmitting ? '로그인 중...' : '로그인'}
            </Button>
          </form>

          {/* 구분선 */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs text-muted-foreground">
              <span className="bg-card px-3">또는</span>
            </div>
          </div>

          {/* 소셜 로그인 (추후 연동) */}
          <Button variant="outline" size="xl" className="w-full" disabled>
            <KakaoIcon />
            카카오로 로그인
          </Button>
        </div>

        {/* 회원가입 링크 */}
        <p className="text-center text-sm text-muted-foreground">
          아직 회원이 아니신가요?{' '}
          <Link to="/auth/signup" className="text-primary font-medium hover:underline">
            회원가입
          </Link>
        </p>

      </div>
    </div>
  )
}

function KakaoIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="size-4 mr-2 fill-[#3C1E1E]">
      <path d="M12 3C6.48 3 2 6.48 2 10.8c0 2.72 1.6 5.12 4 6.56l-.96 3.52 4.16-2.72c.88.16 1.84.24 2.8.24 5.52 0 10-3.48 10-7.8S17.52 3 12 3z" />
    </svg>
  )
}
