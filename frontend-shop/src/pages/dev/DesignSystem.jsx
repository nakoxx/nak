import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Slider } from '@/components/ui/slider'

// ── 섹션 래퍼 ─────────────────────────────────────────────
function Section({ title, children }) {
  return (
    <section className="mb-10">
      <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-4">
        {title}
      </h2>
      {children}
    </section>
  )
}

function Row({ label, children }) {
  return (
    <div className="flex flex-wrap items-center gap-3 mb-3">
      {label && <span className="w-24 shrink-0 text-xs text-muted-foreground">{label}</span>}
      {children}
    </div>
  )
}

// ── 컬러 스와치 ───────────────────────────────────────────
const COLOR_TOKENS = [
  { name: 'primary',     cls: 'bg-primary',     label: '#009688' },
  { name: 'secondary',   cls: 'bg-secondary',   label: 'secondary' },
  { name: 'accent',      cls: 'bg-accent',      label: 'accent' },
  { name: 'muted',       cls: 'bg-muted',       label: 'muted' },
  { name: 'destructive', cls: 'bg-destructive', label: 'destructive' },
  { name: 'border',      cls: 'bg-border',      label: 'border' },
  { name: 'background',  cls: 'bg-background border', label: 'background' },
  { name: 'foreground',  cls: 'bg-foreground',  label: 'foreground' },
]

export default function DesignSystem() {
  const [sliderVal, setSliderVal] = useState([30000])
  const [checked, setChecked] = useState(false)
  const [radio, setRadio] = useState('card')

  return (
    <div className="min-h-screen bg-background">
      {/* 상단 헤더 */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur border-b px-6 py-3 flex items-center justify-between">
        <div>
          <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded">DEV ONLY</span>
          <span className="ml-3 font-semibold text-foreground">NAK Shop — Design System</span>
        </div>
        <Button variant="ghost" size="sm" onClick={() => history.back()}>← 돌아가기</Button>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10">

        {/* 컬러 */}
        <Section title="Colors">
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
            {COLOR_TOKENS.map(({ name, cls, label }) => (
              <div key={name} className="flex flex-col gap-1.5">
                <div className={`h-12 rounded-lg border ${cls}`} />
                <span className="text-xs font-medium text-foreground">{name}</span>
                <span className="text-[10px] text-muted-foreground font-mono">{label}</span>
              </div>
            ))}
          </div>
        </Section>

        <Separator className="my-8" />

        {/* 버튼 */}
        <Section title="Button">
          <Row label="variant">
            <Button>Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="link">Link</Button>
          </Row>
          <Row label="size">
            <Button size="xl">XL — 장바구니 담기</Button>
            <Button>Default</Button>
            <Button size="lg">LG</Button>
            <Button size="sm">SM</Button>
            <Button size="xs">XS</Button>
          </Row>
          <Row label="state">
            <Button disabled>Disabled</Button>
            <Button size="icon" variant="outline">✕</Button>
          </Row>
        </Section>

        <Separator className="my-8" />

        {/* Input */}
        <Section title="Input">
          <Row label="기본">
            <Input placeholder="검색어를 입력하세요" className="max-w-xs" />
          </Row>
          <Row label="비활성">
            <Input placeholder="비활성 입력" disabled className="max-w-xs" />
          </Row>
          <Row label="Label">
            <div className="grid gap-1.5">
              <Label htmlFor="email">이메일</Label>
              <Input id="email" type="email" placeholder="user@example.com" className="max-w-xs" />
            </div>
          </Row>
        </Section>

        <Separator className="my-8" />

        {/* Badge */}
        <Section title="Badge">
          <Row label="기본">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
          </Row>
          <Row label="주문 상태">
            <Badge variant="pending">결제 대기</Badge>
            <Badge variant="shipping">배송 중</Badge>
            <Badge variant="delivered">배송 완료</Badge>
            <Badge variant="cancelled">취소됨</Badge>
          </Row>
          <Row label="상품 태그">
            <Badge variant="new">NEW</Badge>
            <Badge variant="sale">SALE</Badge>
          </Row>
        </Section>

        <Separator className="my-8" />

        {/* Card */}
        <Section title="Card">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>상품 카드 예시</CardTitle>
                <CardDescription>카드 설명 텍스트가 들어갑니다.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">CardContent 영역입니다.</p>
              </CardContent>
            </Card>
            <Card className="border-primary/30 bg-primary/5">
              <CardHeader>
                <CardTitle className="text-primary">강조 카드</CardTitle>
                <CardDescription>primary 컬러 border 적용</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">장바구니 담기</Button>
              </CardContent>
            </Card>
          </div>
        </Section>

        <Separator className="my-8" />

        {/* Tabs */}
        <Section title="Tabs">
          <Tabs defaultValue="all">
            <TabsList>
              <TabsTrigger value="all">전체</TabsTrigger>
              <TabsTrigger value="shipping">배송 중</TabsTrigger>
              <TabsTrigger value="done">배송 완료</TabsTrigger>
              <TabsTrigger value="cancel">취소</TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="mt-4 text-sm text-muted-foreground">전체 주문 목록이 표시됩니다.</TabsContent>
            <TabsContent value="shipping" className="mt-4 text-sm text-muted-foreground">배송 중인 주문만 표시됩니다.</TabsContent>
            <TabsContent value="done" className="mt-4 text-sm text-muted-foreground">배송 완료된 주문만 표시됩니다.</TabsContent>
            <TabsContent value="cancel" className="mt-4 text-sm text-muted-foreground">취소된 주문만 표시됩니다.</TabsContent>
          </Tabs>
        </Section>

        <Separator className="my-8" />

        {/* Select */}
        <Section title="Select">
          <Row label="정렬">
            <Select defaultValue="newest">
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">최신순</SelectItem>
                <SelectItem value="popular">인기순</SelectItem>
                <SelectItem value="low">낮은 가격순</SelectItem>
                <SelectItem value="high">높은 가격순</SelectItem>
              </SelectContent>
            </Select>
          </Row>
        </Section>

        <Separator className="my-8" />

        {/* Checkbox / Radio */}
        <Section title="Checkbox · RadioGroup">
          <Row label="Checkbox">
            <div className="flex items-center gap-2">
              <Checkbox id="agree" checked={checked} onCheckedChange={setChecked} />
              <Label htmlFor="agree">이용약관에 동의합니다</Label>
            </div>
          </Row>
          <Row label="RadioGroup">
            <RadioGroup value={radio} onValueChange={setRadio} className="flex gap-4">
              {[['card', '신용카드'], ['kakao', '카카오페이'], ['naver', '네이버페이']].map(([v, l]) => (
                <div key={v} className="flex items-center gap-2">
                  <RadioGroupItem value={v} id={v} />
                  <Label htmlFor={v}>{l}</Label>
                </div>
              ))}
            </RadioGroup>
          </Row>
        </Section>

        <Separator className="my-8" />

        {/* Slider */}
        <Section title="Slider">
          <div className="max-w-xs">
            <div className="flex justify-between text-xs text-muted-foreground mb-3">
              <span>0원</span>
              <span className="font-medium text-foreground">{sliderVal[0].toLocaleString()}원 이하</span>
              <span>100,000원</span>
            </div>
            <Slider
              min={0} max={100000} step={1000}
              value={sliderVal}
              onValueChange={setSliderVal}
            />
          </div>
        </Section>

        <Separator className="my-8" />

        {/* Skeleton */}
        <Section title="Skeleton">
          <div className="flex gap-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex flex-col gap-2">
                <Skeleton className="h-40 w-32 rounded-lg" />
                <Skeleton className="h-3 w-28" />
                <Skeleton className="h-3 w-20" />
              </div>
            ))}
          </div>
        </Section>

        <Separator className="my-8" />

        {/* Dialog / Sheet */}
        <Section title="Dialog · Sheet">
          <Row>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">Dialog 열기</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>상품 옵션 선택</DialogTitle>
                  <DialogDescription>원하는 옵션을 선택해주세요.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-3 py-4">
                  <Select>
                    <SelectTrigger><SelectValue placeholder="색상 선택" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="black">블랙</SelectItem>
                      <SelectItem value="white">화이트</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button className="w-full">장바구니 담기</Button>
                </div>
              </DialogContent>
            </Dialog>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline">Sheet 열기 (필터)</Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>필터</SheetTitle>
                </SheetHeader>
                <div className="mt-6 flex flex-col gap-6">
                  <div>
                    <p className="text-sm font-medium mb-3">카테고리</p>
                    {['상의', '하의', '아우터', '신발'].map(c => (
                      <div key={c} className="flex items-center gap-2 mb-2">
                        <Checkbox id={c} />
                        <Label htmlFor={c}>{c}</Label>
                      </div>
                    ))}
                  </div>
                  <Separator />
                  <div>
                    <p className="text-sm font-medium mb-3">가격대</p>
                    <Slider min={0} max={100000} step={1000} defaultValue={[50000]} />
                  </div>
                  <Button className="w-full mt-auto">필터 적용</Button>
                </div>
              </SheetContent>
            </Sheet>
          </Row>
        </Section>

      </div>
    </div>
  )
}
