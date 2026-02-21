'use client'

import { useState, useMemo, useEffect } from 'react'
import { useStore, type ViewType, type Appointment, type ClientProfile, type Product, type Service, type User, type BarberShop, type BookingStep } from '@/lib/store'
import { format, startOfWeek, addDays, isToday, isSameDay, addWeeks, subWeeks, isBefore, isAfter, parseISO, addHours } from 'date-fns'
import { es } from 'date-fns/locale'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Calendar,
  Users,
  Scissors,
  Package,
  BarChart3,
  Settings,
  Menu,
  X,
  Plus,
  Search,
  Edit,
  Trash2,
  Clock,
  Phone,
  Mail,
  MapPin,
  TrendingUp,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  XCircle,
  ChevronLeft,
  ChevronRight,
  Bell,
  LogOut,
  User as UserIcon,
  CreditCard,
  Wallet,
  Smartphone,
  Building2,
  Crown,
  Zap,
  Star,
  Home,
  CalendarDays,
  UserCircle,
  ArrowRight,
  ArrowLeft,
  MapPin as LocationIcon,
  Sparkles,
  QrCode,
  Ticket,
  XCircle as CancelIcon,
  Store,
  Briefcase,
  RefreshCw,
} from 'lucide-react'
import { Minus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { 
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend 
} from 'recharts'
import { toast } from 'sonner'

// ==================== SPLASH SCREEN ====================
function SplashScreen() {
  const { selectRole } = useStore()
  const [logoLoaded, setLogoLoaded] = useState(false)

  useEffect(() => {
    setTimeout(() => setLogoLoaded(true), 300)
  }, [])

  const roleButtons = [
    { 
      role: 'OWNER' as const, 
      label: 'Soy Dueño', 
      icon: <Crown className="w-8 h-8" />, 
      description: 'Panel completo de administración',
      color: 'from-amber-500 to-yellow-600',
      hoverColor: 'hover:from-amber-400 hover:to-yellow-500'
    },
    { 
      role: 'BARBER' as const, 
      label: 'Soy Barbero', 
      icon: <Scissors className="w-8 h-8" />, 
      description: 'Mi agenda y mis clientes',
      color: 'from-emerald-500 to-green-600',
      hoverColor: 'hover:from-emerald-400 hover:to-green-500'
    },
    { 
      role: 'CLIENT' as const, 
      label: 'Soy Cliente', 
      icon: <UserIcon className="w-8 h-8" />, 
      description: 'Reservar mi corte',
      color: 'from-blue-500 to-cyan-600',
      hoverColor: 'hover:from-blue-400 hover:to-cyan-500'
    },
  ]

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(45deg, #D4AF37 0, #D4AF37 1px, transparent 0, transparent 50%)`,
          backgroundSize: '20px 20px'
        }} />
      </div>
      
      {/* Animated Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/10 rounded-full blur-3xl animate-pulse" />

      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: logoLoaded ? 1 : 0, scale: logoLoaded ? 1 : 0.8 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative z-10 text-center mb-12"
      >
        <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center shadow-2xl shadow-gold/30">
          <motion.div
            initial={{ rotate: -10 }}
            animate={{ rotate: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Scissors className="w-12 h-12 text-black" />
          </motion.div>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gold mb-2 tracking-tight">Barber Kings</h1>
        <p className="text-xl text-gold/80 font-medium">Paraguay</p>
        <p className="text-muted-foreground mt-2 text-lg">Tu estilo, tu momento</p>
      </motion.div>

      {/* Role Selection */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: logoLoaded ? 1 : 0, y: logoLoaded ? 0 : 30 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative z-10 w-full max-w-md space-y-4"
      >
        {roleButtons.map((btn, index) => (
          <motion.button
            key={btn.role}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
            onClick={() => selectRole(btn.role)}
            className={`w-full p-4 rounded-xl bg-gradient-to-r ${btn.color} ${btn.hoverColor} text-white transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl`}
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
                {btn.icon}
              </div>
              <div className="text-left flex-1">
                <p className="text-lg font-bold">{btn.label}</p>
                <p className="text-sm text-white/80">{btn.description}</p>
              </div>
              <ArrowRight className="w-5 h-5 opacity-70" />
            </div>
          </motion.button>
        ))}
      </motion.div>

      {/* Footer */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="absolute bottom-6 text-muted-foreground text-sm"
      >
        © 2024 Barber Kings Paraguay
      </motion.p>
    </div>
  )
}

// ==================== CLIENT VIEWS ====================

// Navigation items for Client
const clientNavItems = [
  { id: 'home' as const, label: 'Inicio', icon: <Home className="w-5 h-5" /> },
  { id: 'appointments' as const, label: 'Mis Citas', icon: <CalendarDays className="w-5 h-5" /> },
  { id: 'profile' as const, label: 'Perfil', icon: <UserCircle className="w-5 h-5" /> },
  { id: 'settings' as const, label: 'Config', icon: <Settings className="w-5 h-5" /> },
]

// Client Home - Booking Flow
function ClientHomeView() {
  const store = useStore()
  const { 
    currentBookingStep, setBookingStep,
    selectedBarbershop, setSelectedBarbershop,
    selectedService, setSelectedService,
    selectedBarberForBooking, setSelectedBarberForBooking,
    selectedTime, setSelectedTime,
    selectedDate, setSelectedDate,
    bookingNotes, setBookingNotes,
    shops, services, barbers,
    confirmBooking, resetBooking
  } = store

  const [confirmationCode, setConfirmationCode] = useState<string | null>(null)
  const [showConfirmation, setShowConfirmation] = useState(false)

  // Generate available time slots
  const availableTimeSlots = useMemo(() => {
    const slots = []
    for (let h = 9; h <= 18; h++) {
      slots.push(`${h.toString().padStart(2, '0')}:00`)
      if (h < 19) slots.push(`${h.toString().padStart(2, '0')}:30`)
    }
    return slots
  }, [])

  // Generate week dates
  const weekDates = useMemo(() => {
    const dates = []
    const today = new Date()
    for (let i = 0; i < 14; i++) {
      const date = addDays(today, i)
      if (date.getDay() !== 0) { // Skip Sunday
        dates.push(date)
      }
    }
    return dates
  }, [])

  const handleConfirmBooking = () => {
    const code = confirmBooking()
    if (code) {
      setConfirmationCode(code)
      setShowConfirmation(true)
      toast.success('¡Reserva confirmada!')
    }
  }

  // Formatear precio en Guaraníes (moneda principal de Paraguay)
  const formatPrice = (price: number) => {
    return `₲${price.toLocaleString('es-PY')}`
  }
  
  // Formatear precio con descuento
  const formatPriceWithDiscount = (price: number, discountPercent: number) => {
    const discounted = Math.round(price * (1 - discountPercent / 100))
    return {
      original: formatPrice(price),
      discounted: formatPrice(discounted),
      saved: formatPrice(price - discounted)
    }
  }

  // Step 1: Select Barbershop
  const renderStep1 = () => (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="space-y-4"
    >
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-gold">Elige tu Barbería</h3>
        <p className="text-muted-foreground">Selecciona la sucursal de tu preferencia</p>
      </div>
      
      <div className="grid gap-4">
        {shops.map((shop, index) => (
          <motion.div
            key={shop.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card 
              className={`bg-[#1A1A1A] border-2 cursor-pointer transition-all hover:shadow-lg hover:shadow-gold/10 ${
                selectedBarbershop?.id === shop.id ? 'border-gold' : 'border-gold/20 hover:border-gold/40'
              }`}
              onClick={() => {
                setSelectedBarbershop(shop)
                setTimeout(() => setBookingStep(2), 300)
              }}
            >
              <CardContent className="p-4">
                <div className="flex gap-4">
                  <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-gold/20 to-gold/5 flex items-center justify-center">
                    <Store className="w-10 h-10 text-gold" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-bold text-lg">{shop.name}</h4>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                          <MapPin className="w-4 h-4" />
                          {shop.address}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 bg-gold/20 px-2 py-1 rounded-lg">
                        <Star className="w-4 h-4 text-gold fill-gold" />
                        <span className="text-sm font-bold text-gold">{shop.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {shop.openingTime} - {shop.closingTime}
                      </div>
                      <div className="flex items-center gap-1">
                        <Phone className="w-4 h-4" />
                        {shop.phone}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )

  // Step 2: Select Service
  const renderStep2 = () => (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="space-y-4"
    >
      <button
        onClick={() => setBookingStep(1)}
        className="flex items-center gap-2 text-muted-foreground hover:text-gold transition-colors mb-4"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver
      </button>

      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-gold">Elige tu Servicio</h3>
        <p className="text-muted-foreground">¿Qué te gustaría hoy?</p>
      </div>

      <div className="grid gap-3">
        {services.filter(s => s.isActive).map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card 
              className={`bg-[#1A1A1A] border-2 cursor-pointer transition-all hover:shadow-lg hover:shadow-gold/10 ${
                selectedService?.id === service.id ? 'border-gold' : 'border-gold/20 hover:border-gold/40'
              }`}
              onClick={() => {
                setSelectedService(service)
                setTimeout(() => setBookingStep(3), 300)
              }}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/10 flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <h4 className="font-bold">{service.name}</h4>
                      <p className="text-sm text-muted-foreground">{service.description}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Clock className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{service.duration} min</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gold text-lg">${service.price}</p>
                    <p className="text-xs text-muted-foreground">₲{service.price.toLocaleString("es-PY")}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )

  // Step 3: Select Barber and Time
  const renderStep3 = () => (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="space-y-6"
    >
      <button
        onClick={() => setBookingStep(2)}
        className="flex items-center gap-2 text-muted-foreground hover:text-gold transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver
      </button>

      <div className="text-center">
        <h3 className="text-2xl font-bold text-gold">Elige Barbero y Horario</h3>
        <p className="text-muted-foreground">Selecciona tu barbero preferido y el horario</p>
      </div>

      {/* Barbers */}
      <div>
        <h4 className="text-sm font-medium text-muted-foreground mb-3">BARBEROS DISPONIBLES</h4>
        <div className="grid grid-cols-2 gap-3">
          {barbers.map((barber, index) => (
            <motion.div
              key={barber.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card 
                className={`bg-[#1A1A1A] border-2 cursor-pointer transition-all ${
                  selectedBarberForBooking?.id === barber.id ? 'border-emerald-500' : 'border-gold/20 hover:border-gold/40'
                }`}
                onClick={() => setSelectedBarberForBooking(barber)}
              >
                <CardContent className="p-3 text-center">
                  <Avatar className="w-14 h-14 mx-auto mb-2 border-2 border-gold/30">
                    <AvatarFallback className="bg-emerald-500/20 text-emerald-400 text-lg">
                      {barber.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <p className="font-medium text-sm">{barber.name.split(' ')[0]}</p>
                  <div className="flex items-center justify-center gap-1 mt-1">
                    <Star className="w-3 h-3 text-gold fill-gold" />
                    <span className="text-xs text-gold">{barber.rating || 4.8}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Date Selection */}
      <div>
        <h4 className="text-sm font-medium text-muted-foreground mb-3">FECHA</h4>
        <ScrollArea className="w-full whitespace-nowrap">
          <div className="flex gap-2 pb-2">
            {weekDates.map((date, index) => (
              <motion.button
                key={date.toISOString()}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03 }}
                onClick={() => setSelectedDate(date)}
                className={`flex-shrink-0 px-4 py-3 rounded-xl transition-all ${
                  isSameDay(selectedDate, date)
                    ? 'bg-gold text-black'
                    : 'bg-[#1A1A1A] border border-gold/20 hover:border-gold/40'
                }`}
              >
                <p className="text-xs uppercase">{format(date, 'EEE', { locale: es })}</p>
                <p className="text-lg font-bold">{format(date, 'd')}</p>
              </motion.button>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Time Selection */}
      <div>
        <h4 className="text-sm font-medium text-muted-foreground mb-3">HORARIO</h4>
        <div className="grid grid-cols-4 gap-2">
          {availableTimeSlots.map((time, index) => (
            <motion.button
              key={time}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.02 }}
              onClick={() => setSelectedTime(time)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedTime === time
                  ? 'bg-gold text-black'
                  : 'bg-[#1A1A1A] border border-gold/20 hover:border-gold/40'
              }`}
            >
              {time}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Continue Button */}
      <Button
        onClick={() => setBookingStep(4)}
        disabled={!selectedBarberForBooking || !selectedTime}
        className="w-full bg-gold text-black hover:bg-gold-light py-6 text-lg font-bold disabled:opacity-50"
      >
        Continuar
        <ArrowRight className="w-5 h-5 ml-2" />
      </Button>
    </motion.div>
  )

  // Step 4: Confirm
  const renderStep4 = () => {
    // Obtener promoción disponible para primera reserva
    const availablePromotion = getAvailablePromotion()
    const activePromotion = appliedPromotion || availablePromotion
    const finalDiscount = activePromotion ? activePromotion.discountPercent : 0
    const finalPrice = selectedService ? Math.round(selectedService.price * (1 - finalDiscount / 100)) : 0
    
    return (
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        className="space-y-6"
      >
        <button
          onClick={() => setBookingStep(3)}
          className="flex items-center gap-2 text-muted-foreground hover:text-gold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver
        </button>

        <div className="text-center">
          <h3 className="text-2xl font-bold text-gold">Confirma tu Reserva</h3>
          <p className="text-muted-foreground">Revisa los detalles antes de confirmar</p>
        </div>

        {/* Promoción Banner */}
        {availablePromotion && !appliedPromotion && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-xl p-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-500/30 flex items-center justify-center">
                <Ticket className="w-5 h-5 text-green-400" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-green-400">🎉 ¡Promoción especial!</p>
                <p className="text-sm text-muted-foreground">{availablePromotion.name}</p>
                <p className="text-xs text-green-300">{availablePromotion.description}</p>
              </div>
              <Badge className="bg-green-500 text-white">
                -{availablePromotion.discountPercent}%
              </Badge>
            </div>
          </motion.div>
        )}

        {/* Código de promoción */}
        <div className="bg-[#1A1A1A] rounded-xl p-4 border border-gold/20">
          <Label className="text-sm text-muted-foreground mb-2 block">¿Tienes un código de promoción?</Label>
          <div className="flex gap-2">
            <Input
              value={promotionCode}
              onChange={(e) => setPromotionCode(e.target.value.toUpperCase())}
              placeholder="Ej: VIERNES15"
              className="bg-[#0A0A0A] border-gold/20 uppercase"
            />
            <Button 
              onClick={() => {
                if (applyPromotion(promotionCode)) {
                  toast.success('¡Promoción aplicada!')
                } else {
                  toast.error('Código no válido')
                }
              }}
              variant="outline"
              className="border-gold/30 hover:bg-gold/20"
            >
              Aplicar
            </Button>
          </div>
          {appliedPromotion && (
            <div className="flex items-center justify-between mt-3 p-2 bg-green-500/10 rounded-lg">
              <span className="text-sm text-green-400">✓ {appliedPromotion.name}</span>
              <Button variant="ghost" size="sm" onClick={removePromotion} className="text-red-400">
                Quitar
              </Button>
            </div>
          )}
        </div>

        {/* Summary Card */}
        <Card className="bg-[#1A1A1A] border-gold/20">
          <CardContent className="p-6 space-y-4">
            {/* Barbershop */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center">
                <Store className="w-6 h-6 text-gold" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Barbería</p>
                <p className="font-bold">{selectedBarbershop?.name}</p>
              </div>
            </div>

            <Separator className="bg-gold/10" />

            {/* Service */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-blue-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Servicio</p>
                <p className="font-bold">{selectedService?.name}</p>
              </div>
              <p className="font-bold text-gold">{formatPrice(selectedService?.price || 0)}</p>
            </div>

            <Separator className="bg-gold/10" />

            {/* Barber */}
            <div className="flex items-center gap-4">
              <Avatar className="w-12 h-12 border-2 border-gold/30">
                <AvatarFallback className="bg-emerald-500/20 text-emerald-400">
                  {selectedBarberForBooking?.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm text-muted-foreground">Barbero</p>
                <p className="font-bold">{selectedBarberForBooking?.name}</p>
              </div>
            </div>

            <Separator className="bg-gold/10" />

            {/* Date & Time */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Fecha y Hora</p>
                <p className="font-bold">
                  {format(selectedDate, "EEEE, d 'de' MMMM", { locale: es })} a las {selectedTime}
                </p>
              </div>
            </div>

            <Separator className="bg-gold/10" />

            {/* Notes */}
            <div>
              <Label className="text-sm text-muted-foreground">Notas adicionales (opcional)</Label>
              <Textarea
                value={bookingNotes}
                onChange={(e) => setBookingNotes(e.target.value)}
                placeholder="¿Alguna preferencia especial?"
                className="mt-2 bg-[#0A0A0A] border-gold/20 focus:border-gold resize-none"
                rows={2}
              />
            </div>
          </CardContent>
        </Card>

        {/* Total con descuento */}
        <div className="space-y-2">
          {activePromotion && selectedService && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="line-through text-muted-foreground">{formatPrice(selectedService.price)}</span>
            </div>
          )}
          {activePromotion && (
            <div className="flex items-center justify-between text-sm text-green-400">
              <span>Descuento ({activePromotion.discountPercent}%)</span>
              <span>-{formatPrice(selectedService ? selectedService.price - finalPrice : 0)}</span>
            </div>
          )}
          <div className="flex items-center justify-between p-4 bg-gold/10 rounded-xl">
            <span className="font-medium">Total a pagar</span>
            <div className="text-right">
              <p className="text-2xl font-bold text-gold">{formatPrice(finalPrice)}</p>
              {activePromotion && selectedService && (
                <p className="text-sm text-green-400">¡Ahorras {formatPrice(selectedService.price - finalPrice)}!</p>
              )}
            </div>
          </div>
        </div>

        {/* Confirm Button */}
        <Button
          onClick={handleConfirmBooking}
          className="w-full bg-gold text-black hover:bg-gold-light py-6 text-lg font-bold"
        >
          <CheckCircle className="w-5 h-5 mr-2" />
          Confirmar Reserva
        </Button>
      </motion.div>
    )
  }

  // Confirmation Modal
  const renderConfirmationModal = () => (
    <Dialog open={showConfirmation} onOpenChange={(open) => {
      setShowConfirmation(open)
      if (!open) resetBooking()
    }}>
      <DialogContent className="bg-[#1A1A1A] border-gold/30 text-white max-w-sm">
        <div className="text-center py-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="w-20 h-20 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center"
          >
            <CheckCircle className="w-10 h-10 text-green-500" />
          </motion.div>
          
          <h3 className="text-2xl font-bold text-gold mb-2">¡Reserva Confirmada!</h3>
          <p className="text-muted-foreground mb-6">Tu cita ha sido agendada exitosamente</p>

          <div className="bg-[#0A0A0A] rounded-xl p-4 mb-4">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Ticket className="w-5 h-5 text-gold" />
              <span className="text-sm text-muted-foreground">Código de reserva</span>
            </div>
            <p className="text-2xl font-mono font-bold text-gold">{confirmationCode}</p>
          </div>

          <div className="bg-gold/10 rounded-xl p-4 text-left text-sm">
            <p className="text-muted-foreground mb-1">{selectedBarbershop?.name}</p>
            <p className="font-medium">{selectedService?.name}</p>
            <p className="text-muted-foreground">
              {format(selectedDate, "d 'de' MMMM", { locale: es })} a las {selectedTime}
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button
            onClick={() => {
              setShowConfirmation(false)
              resetBooking()
            }}
            className="w-full bg-gold text-black hover:bg-gold-light"
          >
            Perfecto
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )

  return (
    <div className="min-h-screen pb-20">
      {/* Progress Steps */}
      <div className="sticky top-0 z-10 bg-[#0A0A0A] border-b border-gold/20 p-4">
        <div className="flex items-center justify-between max-w-md mx-auto">
          {['Barbería', 'Servicio', 'Horario', 'Confirmar'].map((step, index) => (
            <div key={step} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                currentBookingStep > index + 1 
                  ? 'bg-gold text-black' 
                  : currentBookingStep === index + 1 
                    ? 'bg-gold/20 text-gold border-2 border-gold' 
                    : 'bg-muted text-muted-foreground'
              }`}>
                {currentBookingStep > index + 1 ? <CheckCircle className="w-4 h-4" /> : index + 1}
              </div>
              {index < 3 && (
                <div className={`w-8 h-0.5 mx-1 transition-all ${
                  currentBookingStep > index + 1 ? 'bg-gold' : 'bg-muted'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 max-w-lg mx-auto">
        <AnimatePresence mode="wait">
          {currentBookingStep === 1 && <div key="step1">{renderStep1()}</div>}
          {currentBookingStep === 2 && <div key="step2">{renderStep2()}</div>}
          {currentBookingStep === 3 && <div key="step3">{renderStep3()}</div>}
          {currentBookingStep === 4 && <div key="step4">{renderStep4()}</div>}
        </AnimatePresence>
      </div>

      {renderConfirmationModal()}
    </div>
  )
}

// Client Appointments View
function ClientAppointmentsView() {
  const { appointments, cancelAppointment, currentUser } = useStore()
  
  const now = new Date()
  
  const myAppointments = useMemo(() => {
    return appointments
      .filter(apt => apt.clientId === currentUser?.id || apt.client?.phone === currentUser?.phone)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }, [appointments, currentUser])

  const upcomingAppointments = useMemo(() => {
    return myAppointments.filter(apt => 
      (apt.status === 'PENDING' || apt.status === 'CONFIRMED') && 
      isAfter(parseISO(apt.date), now)
    )
  }, [myAppointments, now])

  const pastAppointments = useMemo(() => {
    return myAppointments.filter(apt => 
      apt.status === 'COMPLETED' || 
      apt.status === 'CANCELLED' || 
      isBefore(parseISO(apt.date), now)
    )
  }, [myAppointments, now])

  const canCancel = (date: string) => {
    const appointmentDate = parseISO(date)
    const twoHoursBefore = addHours(appointmentDate, -2)
    return isAfter(twoHoursBefore, now)
  }

  const handleCancel = (apt: Appointment) => {
    if (!canCancel(apt.date)) {
      toast.error('No puedes cancelar una cita con menos de 2 horas de anticipación')
      return
    }
    cancelAppointment(apt.id)
    toast.success('Cita cancelada exitosamente')
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
      case 'CONFIRMED': return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
      case 'COMPLETED': return 'bg-green-500/20 text-green-400 border-green-500/30'
      case 'CANCELLED': return 'bg-red-500/20 text-red-400 border-red-500/30'
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'PENDING': return 'Pendiente'
      case 'CONFIRMED': return 'Confirmada'
      case 'COMPLETED': return 'Completada'
      case 'CANCELLED': return 'Cancelada'
      default: return status
    }
  }

  const renderAppointmentCard = (apt: Appointment) => (
    <motion.div
      key={apt.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#1A1A1A] rounded-xl border border-gold/20 overflow-hidden"
    >
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="font-bold">{apt.service?.name}</p>
            <p className="text-sm text-muted-foreground">{apt.shop?.name}</p>
          </div>
          <Badge className={getStatusColor(apt.status)}>
            {getStatusLabel(apt.status)}
          </Badge>
        </div>
        
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {format(parseISO(apt.date), "d MMM", { locale: es })}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {format(parseISO(apt.date), 'HH:mm')}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Avatar className="w-8 h-8">
            <AvatarFallback className="bg-emerald-500/20 text-emerald-400 text-xs">
              {apt.barber?.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <span className="text-sm">{apt.barber?.name}</span>
        </div>

        {apt.confirmationCode && (
          <div className="mt-3 pt-3 border-t border-gold/10 flex items-center gap-2">
            <Ticket className="w-4 h-4 text-gold" />
            <span className="text-xs text-muted-foreground">Código:</span>
            <span className="text-sm font-mono font-bold text-gold">{apt.confirmationCode}</span>
          </div>
        )}
      </div>

      {(apt.status === 'PENDING' || apt.status === 'CONFIRMED') && canCancel(apt.date) && (
        <div className="px-4 pb-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleCancel(apt)}
            className="w-full border-red-500/30 text-red-400 hover:bg-red-500/20"
          >
            <CancelIcon className="w-4 h-4 mr-2" />
            Cancelar Cita
          </Button>
        </div>
      )}
    </motion.div>
  )

  return (
    <div className="min-h-screen pb-20 p-4">
      <div className="max-w-lg mx-auto">
        <h2 className="text-2xl font-bold text-gold mb-6">Mis Citas</h2>

        <Tabs defaultValue="upcoming" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-[#1A1A1A] mb-4">
            <TabsTrigger value="upcoming" className="data-[state=active]:bg-gold data-[state=active]:text-black">
              Próximas ({upcomingAppointments.length})
            </TabsTrigger>
            <TabsTrigger value="past" className="data-[state=active]:bg-gold data-[state=active]:text-black">
              Historial
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-4">
            {upcomingAppointments.length === 0 ? (
              <div className="text-center py-12">
                <CalendarDays className="w-16 h-16 mx-auto text-muted-foreground/30 mb-4" />
                <p className="text-muted-foreground">No tienes citas programadas</p>
                <Button 
                  onClick={() => useStore.getState().setCurrentView('home')}
                  className="mt-4 bg-gold text-black hover:bg-gold-light"
                >
                  Reservar ahora
                </Button>
              </div>
            ) : (
              upcomingAppointments.map(renderAppointmentCard)
            )}
          </TabsContent>

          <TabsContent value="past" className="space-y-4">
            {pastAppointments.length === 0 ? (
              <div className="text-center py-12">
                <Clock className="w-16 h-16 mx-auto text-muted-foreground/30 mb-4" />
                <p className="text-muted-foreground">No hay historial de citas</p>
              </div>
            ) : (
              pastAppointments.map(renderAppointmentCard)
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

// Client Profile View
function ClientProfileView() {
  const { currentUser } = useStore()
  
  return (
    <div className="min-h-screen pb-20 p-4">
      <div className="max-w-lg mx-auto">
        <h2 className="text-2xl font-bold text-gold mb-6">Mi Perfil</h2>

        <Card className="bg-[#1A1A1A] border-gold/20">
          <CardContent className="p-6 text-center">
            <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-gold/30">
              <AvatarFallback className="bg-blue-500/20 text-blue-400 text-2xl">
                {currentUser?.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <h3 className="text-xl font-bold">{currentUser?.name}</h3>
            <p className="text-muted-foreground">{currentUser?.email}</p>
            <p className="text-muted-foreground">{currentUser?.phone}</p>
          </CardContent>
        </Card>

        <div className="mt-6 space-y-3">
          <Card className="bg-[#1A1A1A] border-gold/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <Bell className="w-5 h-5 text-gold" />
                <span>Notificaciones</span>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-[#1A1A1A] border-gold/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <CreditCard className="w-5 h-5 text-gold" />
                <span>Métodos de Pago</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

// ==================== OWNER VIEWS ====================

const ownerNavItems = [
  { id: 'dashboard' as const, label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
  { id: 'calendar' as const, label: 'Agenda', icon: <Calendar className="w-5 h-5" /> },
  { id: 'clients' as const, label: 'Clientes', icon: <Users className="w-5 h-5" /> },
  { id: 'services' as const, label: 'Servicios', icon: <Scissors className="w-5 h-5" /> },
  { id: 'inventory' as const, label: 'Inventario', icon: <Package className="w-5 h-5" /> },
  { id: 'reports' as const, label: 'Reportes', icon: <BarChart3 className="w-5 h-5" /> },
  { id: 'settings' as const, label: 'Config', icon: <Settings className="w-5 h-5" /> },
]

// Owner Dashboard View
function OwnerDashboardView() {
  const store = useStore()
  
  const todayAppointments = useMemo(() => {
    return store.appointments.filter(apt => isSameDay(parseISO(apt.date), new Date()))
  }, [store.appointments])

  const pendingAppointments = useMemo(() => {
    return store.appointments.filter(apt => apt.status === 'PENDING' || apt.status === 'CONFIRMED')
  }, [store.appointments])

  const lowStockProducts = useMemo(() => {
    return store.products.filter(p => p.stock <= p.minStock)
  }, [store.products])

  const todayRevenue = useMemo(() => {
    return todayAppointments
      .filter(apt => apt.status === 'COMPLETED' && apt.totalAmount)
      .reduce((sum, apt) => sum + (apt.totalAmount || 0), 0)
  }, [todayAppointments])

  const weeklyChartData = useMemo(() => {
    const days = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']
    const start = startOfWeek(new Date(), { weekStartsOn: 1 })
    
    return days.map((day, index) => {
      const date = addDays(start, index)
      const dayAppointments = store.appointments.filter(
        apt => isSameDay(parseISO(apt.date), date) && apt.status === 'COMPLETED'
      )
      const revenue = dayAppointments.reduce((sum, apt) => sum + (apt.totalAmount || 0), 0)
      return { name: day, ventas: revenue, citas: dayAppointments.length }
    })
  }, [store.appointments])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
      case 'CONFIRMED': return 'bg-green-500/20 text-green-400 border-green-500/30'
      case 'COMPLETED': return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
      case 'CANCELLED': return 'bg-red-500/20 text-red-400 border-red-500/30'
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'PENDING': return 'Pendiente'
      case 'CONFIRMED': return 'Confirmada'
      case 'COMPLETED': return 'Completada'
      case 'CANCELLED': return 'Cancelada'
      default: return status
    }
  }

  const handleUpdateStatus = (id: string, status: 'CONFIRMED' | 'COMPLETED' | 'CANCELLED') => {
    const appointment = store.appointments.find(a => a.id === id)
    if (appointment && status === 'COMPLETED') {
      store.updateAppointment(id, { 
        status, 
        paymentStatus: 'PAID',
        totalAmount: appointment.service?.price,
        paymentMethod: 'CASH'
      })
    } else {
      store.updateAppointment(id, { status })
    }
    toast.success(`Cita ${getStatusLabel(status).toLowerCase()}`)
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0 }}
        >
          <Card className="bg-[#1A1A1A] border-gold/20">
            <CardContent className="p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Citas Hoy</p>
                  <p className="text-2xl md:text-3xl font-bold text-gold">{todayAppointments.length}</p>
                </div>
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gold/20 flex items-center justify-center">
                  <Calendar className="w-5 h-5 md:w-6 md:h-6 text-gold" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="bg-[#1A1A1A] border-gold/20">
            <CardContent className="p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Ingresos Hoy</p>
                  <p className="text-2xl md:text-3xl font-bold text-gold">${todayRevenue.toFixed(0)}</p>
                </div>
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 md:w-6 md:h-6 text-green-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="bg-[#1A1A1A] border-gold/20">
            <CardContent className="p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pendientes</p>
                  <p className="text-2xl md:text-3xl font-bold text-yellow-400">{pendingAppointments.length}</p>
                </div>
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-yellow-500/20 flex items-center justify-center">
                  <Clock className="w-5 h-5 md:w-6 md:h-6 text-yellow-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="bg-[#1A1A1A] border-gold/20">
            <CardContent className="p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Stock Bajo</p>
                  <p className="text-2xl md:text-3xl font-bold text-red-400">{lowStockProducts.length}</p>
                </div>
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 md:w-6 md:h-6 text-red-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="bg-[#1A1A1A] border-gold/20">
          <CardHeader>
            <CardTitle className="text-gold">Ventas de la Semana</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyChartData}>
                  <defs>
                    <linearGradient id="colorVentas" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="name" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid #D4AF37' }}
                    labelStyle={{ color: '#D4AF37' }}
                  />
                  <Area type="monotone" dataKey="ventas" stroke="#D4AF37" fillOpacity={1} fill="url(#colorVentas)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Today's Appointments */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="bg-[#1A1A1A] border-gold/20">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-gold">Citas de Hoy</CardTitle>
            <Button 
              onClick={() => store.openAppointmentModal()} 
              className="bg-gold text-black hover:bg-gold-light"
              size="sm"
            >
              <Plus className="w-4 h-4 mr-2" />
              Nueva
            </Button>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-80">
              <div className="space-y-3">
                {todayAppointments.slice(0, 8).map((apt) => (
                  <div
                    key={apt.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-gold/10"
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-center min-w-[50px]">
                        <p className="text-sm font-bold text-gold">
                          {format(parseISO(apt.date), 'HH:mm')}
                        </p>
                      </div>
                      <Separator orientation="vertical" className="h-10 bg-gold/20" />
                      <div>
                        <p className="font-medium">{apt.client?.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {apt.service?.name} • {apt.barber?.name}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(apt.status)}>
                        {getStatusLabel(apt.status)}
                      </Badge>
                      {apt.status === 'PENDING' && (
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-green-500 hover:bg-green-500/20"
                            onClick={() => handleUpdateStatus(apt.id, 'CONFIRMED')}
                          >
                            <CheckCircle className="w-4 h-4" />
                          </Button>
                        </div>
                      )}
                      {apt.status === 'CONFIRMED' && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-blue-500 hover:bg-blue-500/20"
                          onClick={() => handleUpdateStatus(apt.id, 'COMPLETED')}
                        >
                          <CheckCircle className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
                {todayAppointments.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    No hay citas programadas para hoy
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

// Owner Calendar View (simplified)
function OwnerCalendarView() {
  const store = useStore()
  const [weekOffset, setWeekOffset] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')
  
  const [appointmentForm, setAppointmentForm] = useState({
    clientId: '',
    barberId: '',
    serviceId: '',
    date: '',
    time: '',
    notes: '',
  })

  const getWeekDays = () => {
    const start = startOfWeek(addWeeks(new Date(), weekOffset), { weekStartsOn: 1 })
    return Array.from({ length: 7 }, (_, i) => addDays(start, i))
  }

  const getHourSlots = () => {
    const slots = []
    for (let h = 9; h <= 18; h++) {
      slots.push(`${h.toString().padStart(2, '0')}:00`)
      if (h < 19) slots.push(`${h.toString().padStart(2, '0')}:30`)
    }
    return slots
  }

  const getAppointmentsForSlot = (date: Date, time: string, barberId?: string) => {
    return store.appointments.filter(apt => {
      const aptDate = parseISO(apt.date)
      const aptTime = format(aptDate, 'HH:mm')
      const matchesDate = isSameDay(aptDate, date)
      const matchesTime = aptTime === time
      const matchesBarber = !barberId || apt.barberId === barberId
      return matchesDate && matchesTime && matchesBarber
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
      case 'CONFIRMED': return 'bg-green-500/20 text-green-400 border-green-500/30'
      case 'COMPLETED': return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
      case 'CANCELLED': return 'bg-red-500/20 text-red-400 border-red-500/30'
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
    }
  }

  const handleCreateAppointment = () => {
    if (!appointmentForm.clientId || !appointmentForm.barberId || !appointmentForm.serviceId || !appointmentForm.date || !appointmentForm.time) {
      toast.error('Por favor completa todos los campos')
      return
    }

    const service = store.services.find(s => s.id === appointmentForm.serviceId)
    const client = store.clients.find(c => c.id === appointmentForm.clientId)
    const barber = store.barbers.find(b => b.id === appointmentForm.barberId)
    
    const dateTime = new Date(`${appointmentForm.date}T${appointmentForm.time}`)
    
    store.addAppointment({
      shopId: 'shop1',
      clientId: appointmentForm.clientId,
      barberId: appointmentForm.barberId,
      serviceId: appointmentForm.serviceId,
      date: dateTime.toISOString(),
      status: 'PENDING',
      notes: appointmentForm.notes,
      paymentStatus: 'PENDING',
      client,
      barber,
      service,
    })
    
    toast.success('Cita creada exitosamente')
    store.closeAppointmentModal()
    setAppointmentForm({ clientId: '', barberId: '', serviceId: '', date: '', time: '', notes: '' })
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setWeekOffset(weekOffset - 1)}
            className="border-gold/30 hover:bg-gold/20"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <span className="text-sm md:text-lg font-medium min-w-[140px] md:min-w-[200px] text-center">
            {format(getWeekDays()[0], "d MMM", { locale: es })} - {format(getWeekDays()[6], "d MMM yyyy", { locale: es })}
          </span>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setWeekOffset(weekOffset + 1)}
            className="border-gold/30 hover:bg-gold/20"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setWeekOffset(0)}
            className="text-gold hover:bg-gold/20 hidden md:block"
          >
            Hoy
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <Select
            value={store.selectedBarber?.id || 'all'}
            onValueChange={(value) => store.setSelectedBarber(value === 'all' ? null : store.barbers.find(b => b.id === value) || null)}
          >
            <SelectTrigger className="w-40 md:w-48 bg-muted border-gold/30">
              <SelectValue placeholder="Barberos" />
            </SelectTrigger>
            <SelectContent className="bg-[#1A1A1A] border-gold/30">
              <SelectItem value="all">Todos</SelectItem>
              {store.barbers.map((barber) => (
                <SelectItem key={barber.id} value={barber.id}>
                  {barber.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button 
            onClick={() => store.openAppointmentModal()} 
            className="bg-gold text-black hover:bg-gold-light"
          >
            <Plus className="w-4 h-4 mr-2" />
            Nueva
          </Button>
        </div>
      </div>

      {/* Calendar Grid */}
      <Card className="bg-[#1A1A1A] border-gold/20 overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            {/* Days Header */}
            <div className="grid grid-cols-8 border-b border-gold/20">
              <div className="p-3 text-center text-muted-foreground font-medium border-r border-gold/20 text-sm">
                Hora
              </div>
              {getWeekDays().map((day) => (
                <div
                  key={day.toISOString()}
                  className={`p-3 text-center border-r border-gold/20 last:border-r-0 ${
                    isToday(day) ? 'bg-gold/10' : ''
                  }`}
                >
                  <p className="text-xs text-muted-foreground">{format(day, 'EEE', { locale: es })}</p>
                  <p className={`text-sm md:text-lg font-bold ${isToday(day) ? 'text-gold' : ''}`}>
                    {format(day, 'd')}
                  </p>
                </div>
              ))}
            </div>

            {/* Time Slots */}
            <div className="max-h-[500px] overflow-y-auto">
              {getHourSlots().map((time) => (
                <div key={time} className="grid grid-cols-8 border-b border-gold/10">
                  <div className="p-2 text-center text-xs text-muted-foreground border-r border-gold/20 bg-muted/30">
                    {time}
                  </div>
                  {getWeekDays().map((day) => {
                    const appointments = getAppointmentsForSlot(day, time, store.selectedBarber?.id)
                    const isPast = isBefore(day, new Date()) && !isToday(day)
                    
                    return (
                      <div
                        key={`${day.toISOString()}-${time}`}
                        className={`p-1 border-r border-gold/10 last:border-r-0 min-h-[40px] ${
                          isPast ? 'bg-muted/20' : isToday(day) ? 'bg-gold/5' : ''
                        }`}
                        onClick={() => {
                          if (!isPast) {
                            setAppointmentForm({
                              ...appointmentForm,
                              date: format(day, 'yyyy-MM-dd'),
                              time,
                            })
                            store.openAppointmentModal()
                          }
                        }}
                      >
                        {appointments.map((apt) => (
                          <div
                            key={apt.id}
                            className={`text-xs p-1 rounded cursor-pointer truncate ${getStatusColor(apt.status)}`}
                            onClick={(e) => {
                              e.stopPropagation()
                              store.openAppointmentModal(apt)
                            }}
                          >
                            <p className="font-medium truncate">{apt.client?.name}</p>
                            <p className="text-[10px] opacity-80 truncate">{apt.service?.name}</p>
                          </div>
                        ))}
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Appointment Modal */}
      <Dialog open={store.isAppointmentModalOpen} onOpenChange={(open) => !open && store.closeAppointmentModal()}>
        <DialogContent className="bg-[#1A1A1A] border-gold/30 text-white max-w-md">
          <DialogHeader>
            <DialogTitle className="text-gold">
              {store.editingAppointment ? 'Editar Cita' : 'Nueva Cita'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>Cliente</Label>
              <Select 
                value={appointmentForm.clientId} 
                onValueChange={(v) => setAppointmentForm({...appointmentForm, clientId: v})}
              >
                <SelectTrigger className="bg-[#0A0A0A] border-gold/30 mt-1">
                  <SelectValue placeholder="Seleccionar cliente" />
                </SelectTrigger>
                <SelectContent className="bg-[#1A1A1A] border-gold/30">
                  {store.clients.map(client => (
                    <SelectItem key={client.id} value={client.id}>{client.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Barbero</Label>
              <Select 
                value={appointmentForm.barberId} 
                onValueChange={(v) => setAppointmentForm({...appointmentForm, barberId: v})}
              >
                <SelectTrigger className="bg-[#0A0A0A] border-gold/30 mt-1">
                  <SelectValue placeholder="Seleccionar barbero" />
                </SelectTrigger>
                <SelectContent className="bg-[#1A1A1A] border-gold/30">
                  {store.barbers.map(barber => (
                    <SelectItem key={barber.id} value={barber.id}>{barber.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Servicio</Label>
              <Select 
                value={appointmentForm.serviceId} 
                onValueChange={(v) => setAppointmentForm({...appointmentForm, serviceId: v})}
              >
                <SelectTrigger className="bg-[#0A0A0A] border-gold/30 mt-1">
                  <SelectValue placeholder="Seleccionar servicio" />
                </SelectTrigger>
                <SelectContent className="bg-[#1A1A1A] border-gold/30">
                  {store.services.filter(s => s.isActive).map(service => (
                    <SelectItem key={service.id} value={service.id}>
                      {service.name} - ${service.price}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Fecha</Label>
                <Input 
                  type="date"
                  value={appointmentForm.date}
                  onChange={(e) => setAppointmentForm({...appointmentForm, date: e.target.value})}
                  className="bg-[#0A0A0A] border-gold/30 mt-1"
                />
              </div>
              <div>
                <Label>Hora</Label>
                <Select 
                  value={appointmentForm.time} 
                  onValueChange={(v) => setAppointmentForm({...appointmentForm, time: v})}
                >
                  <SelectTrigger className="bg-[#0A0A0A] border-gold/30 mt-1">
                    <SelectValue placeholder="--:--" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1A1A1A] border-gold/30">
                    {getHourSlots().map(time => (
                      <SelectItem key={time} value={time}>{time}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label>Notas</Label>
              <Textarea 
                value={appointmentForm.notes}
                onChange={(e) => setAppointmentForm({...appointmentForm, notes: e.target.value})}
                placeholder="Notas adicionales..."
                className="bg-[#0A0A0A] border-gold/30 mt-1 resize-none"
                rows={2}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => store.closeAppointmentModal()}>Cancelar</Button>
            <Button className="bg-gold text-black hover:bg-gold-light" onClick={handleCreateAppointment}>
              Guardar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// Owner Clients View
function OwnerClientsView() {
  const store = useStore()
  const [searchQuery, setSearchQuery] = useState('')
  
  const [clientForm, setClientForm] = useState({
    name: '',
    phone: '',
    email: '',
    notes: '',
    favoriteBarberId: '',
  })

  const filteredClients = useMemo(() => {
    if (!searchQuery) return store.clients
    const query = searchQuery.toLowerCase()
    return store.clients.filter(c => 
      c.name.toLowerCase().includes(query) || 
      c.phone.includes(query) ||
      c.email?.toLowerCase().includes(query)
    )
  }, [store.clients, searchQuery])

  // Abrir modal para editar cliente
  const handleEditClient = (client: typeof store.clients[0]) => {
    setClientForm({
      name: client.name,
      phone: client.phone,
      email: client.email || '',
      notes: client.notes || '',
      favoriteBarberId: client.favoriteBarberId || '',
    })
    store.openClientModal(client)
  }

  const handleCreateClient = () => {
    if (!clientForm.name || !clientForm.phone) {
      toast.error('Por favor completa nombre y teléfono')
      return
    }
    
    if (store.editingClient) {
      // Actualizar cliente existente
      store.updateClient(store.editingClient.id, {
        name: clientForm.name,
        phone: clientForm.phone,
        email: clientForm.email || undefined,
        notes: clientForm.notes || undefined,
        favoriteBarberId: clientForm.favoriteBarberId || undefined,
      })
      toast.success('Cliente actualizado exitosamente')
    } else {
      // Crear nuevo cliente
      store.addClient({
        shopId: 'shop1',
        name: clientForm.name,
        phone: clientForm.phone,
        email: clientForm.email || undefined,
        notes: clientForm.notes || undefined,
        favoriteBarberId: clientForm.favoriteBarberId || undefined,
      })
      toast.success('Cliente creado exitosamente')
    }
    
    store.closeClientModal()
    setClientForm({ name: '', phone: '', email: '', notes: '', favoriteBarberId: '' })
  }

  const handleDeleteClient = (id: string, name: string) => {
    if (confirm(`¿Estás seguro de eliminar a "${name}"?`)) {
      store.deleteClient(id)
      toast.success('Cliente eliminado')
    }
  }

  // Resetear formulario cuando se cierra el modal
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      store.closeClientModal()
      setClientForm({ name: '', phone: '', email: '', notes: '', favoriteBarberId: '' })
    }
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Buscar clientes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-muted border-gold/30"
          />
        </div>
        <Button onClick={() => store.openClientModal()} className="bg-gold text-black hover:bg-gold-light">
          <Plus className="w-4 h-4 mr-2" />
          Nuevo Cliente
        </Button>
      </div>

      <Card className="bg-[#1A1A1A] border-gold/20">
        <ScrollArea className="h-[calc(100vh-280px)]">
          <Table>
            <TableHeader>
              <TableRow className="border-gold/20 hover:bg-muted/50">
                <TableHead className="text-gold">Nombre</TableHead>
                <TableHead className="text-gold hidden md:table-cell">Teléfono</TableHead>
                <TableHead className="text-gold hidden lg:table-cell">Email</TableHead>
                <TableHead className="text-gold hidden lg:table-cell">Barbero Fav.</TableHead>
                <TableHead className="text-gold text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClients.map((client) => (
                <TableRow key={client.id} className="border-gold/10 hover:bg-muted/30">
                  <TableCell className="font-medium">{client.name}</TableCell>
                  <TableCell className="hidden md:table-cell">
                    <a href={`tel:${client.phone}`} className="text-gold hover:underline">
                      {client.phone}
                    </a>
                  </TableCell>
                  <TableCell className="text-muted-foreground hidden lg:table-cell">{client.email || '-'}</TableCell>
                  <TableCell className="hidden lg:table-cell">
                    {client.favoriteBarberId ? (
                      <Badge variant="outline" className="border-gold/30 text-gold">
                        {store.barbers.find(b => b.id === client.favoriteBarberId)?.name.split(' ')[0]}
                      </Badge>
                    ) : '-'}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-blue-400 hover:bg-blue-500/20"
                        onClick={() => handleEditClient(client)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-red-400 hover:bg-red-500/20"
                        onClick={() => handleDeleteClient(client.id, client.name)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </Card>

      {/* Client Modal */}
      <Dialog open={store.isClientModalOpen} onOpenChange={handleOpenChange}>
        <DialogContent className="bg-[#1A1A1A] border-gold/30 text-white max-w-md">
          <DialogHeader>
            <DialogTitle className="text-gold">
              {store.editingClient ? 'Editar Cliente' : 'Nuevo Cliente'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>Nombre *</Label>
              <Input 
                value={clientForm.name}
                onChange={(e) => setClientForm({...clientForm, name: e.target.value})}
                placeholder="Nombre completo"
                className="bg-[#0A0A0A] border-gold/30 mt-1"
              />
            </div>
            <div>
              <Label>Teléfono *</Label>
              <Input 
                value={clientForm.phone}
                onChange={(e) => setClientForm({...clientForm, phone: e.target.value})}
                placeholder="+595 981 123 456"
                className="bg-[#0A0A0A] border-gold/30 mt-1"
              />
            </div>
            <div>
              <Label>Email</Label>
              <Input 
                type="email"
                value={clientForm.email}
                onChange={(e) => setClientForm({...clientForm, email: e.target.value})}
                placeholder="email@ejemplo.com"
                className="bg-[#0A0A0A] border-gold/30 mt-1"
              />
            </div>
            <div>
              <Label>Barbero Favorito</Label>
              <Select 
                value={clientForm.favoriteBarberId} 
                onValueChange={(v) => setClientForm({...clientForm, favoriteBarberId: v})}
              >
                <SelectTrigger className="bg-[#0A0A0A] border-gold/30 mt-1">
                  <SelectValue placeholder="Sin preferencia" />
                </SelectTrigger>
                <SelectContent className="bg-[#1A1A1A] border-gold/30">
                  {store.barbers.map(barber => (
                    <SelectItem key={barber.id} value={barber.id}>{barber.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Notas</Label>
              <Textarea 
                value={clientForm.notes}
                onChange={(e) => setClientForm({...clientForm, notes: e.target.value})}
                placeholder="Notas adicionales..."
                className="bg-[#0A0A0A] border-gold/30 mt-1 resize-none"
                rows={2}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => store.closeClientModal()}>Cancelar</Button>
            <Button className="bg-gold text-black hover:bg-gold-light" onClick={handleCreateClient}>
              Guardar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// Owner Services View
function OwnerServicesView() {
  const store = useStore()
  
  const [serviceForm, setServiceForm] = useState({
    name: '',
    description: '',
    price: 0,
    duration: 30,
  })

  // Abrir modal para editar servicio
  const handleEditService = (service: typeof store.services[0]) => {
    setServiceForm({
      name: service.name,
      description: service.description || '',
      price: service.price,
      duration: service.duration,
    })
    store.openServiceModal(service)
  }

  const handleCreateService = () => {
    if (!serviceForm.name || serviceForm.price <= 0) {
      toast.error('Por favor completa nombre y precio')
      return
    }
    
    if (store.editingService) {
      // Actualizar servicio existente
      store.updateService(store.editingService.id, {
        name: serviceForm.name,
        description: serviceForm.description || undefined,
        price: serviceForm.price,
        duration: serviceForm.duration,
      })
      toast.success('Servicio actualizado exitosamente')
    } else {
      // Crear nuevo servicio
      store.addService({
        shopId: 'shop1',
        name: serviceForm.name,
        description: serviceForm.description || undefined,
        price: serviceForm.price,
        duration: serviceForm.duration,
        isActive: true,
      })
      toast.success('Servicio creado exitosamente')
    }
    
    store.closeServiceModal()
    setServiceForm({ name: '', description: '', price: 0, duration: 30 })
  }

  const handleDeleteService = (id: string, name: string) => {
    if (confirm(`¿Estás seguro de eliminar "${name}"?`)) {
      store.deleteService(id)
      toast.success('Servicio eliminado')
    }
  }

  // Resetear formulario cuando se cierra el modal
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      store.closeServiceModal()
      setServiceForm({ name: '', description: '', price: 0, duration: 30 })
    }
  }

  // Formatear precio en Guaraníes
  const formatPrice = (price: number) => {
    return `₲${price.toLocaleString('es-PY')}`
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gold">Servicios</h2>
        <Button onClick={() => store.openServiceModal()} className="bg-gold text-black hover:bg-gold-light">
          <Plus className="w-4 h-4 mr-2" />
          Nuevo Servicio
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {store.services.filter(s => s.isActive).map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="bg-[#1A1A1A] border-gold/20 hover:border-gold/40 transition-all">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold">{service.name}</h3>
                  <div className="w-10 h-10 rounded-lg bg-gold/20 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-gold" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{service.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    {service.duration} min
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gold text-lg">{formatPrice(service.price)}</p>
                  </div>
                </div>
                {/* Botones de acción */}
                <div className="flex justify-end gap-2 mt-3 pt-3 border-t border-gold/10">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEditService(service)}
                    className="border-blue-500/30 text-blue-400 hover:bg-blue-500/20"
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    Editar
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDeleteService(service.id, service.name)}
                    className="border-red-500/30 text-red-400 hover:bg-red-500/20"
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Eliminar
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Service Modal */}
      <Dialog open={store.isServiceModalOpen} onOpenChange={handleOpenChange}>
        <DialogContent className="bg-[#1A1A1A] border-gold/30 text-white max-w-md">
          <DialogHeader>
            <DialogTitle className="text-gold">
              {store.editingService ? 'Editar Servicio' : 'Nuevo Servicio'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>Nombre *</Label>
              <Input 
                value={serviceForm.name}
                onChange={(e) => setServiceForm({...serviceForm, name: e.target.value})}
                placeholder="Nombre del servicio"
                className="bg-[#0A0A0A] border-gold/30 mt-1"
              />
            </div>
            <div>
              <Label>Descripción</Label>
              <Textarea 
                value={serviceForm.description}
                onChange={(e) => setServiceForm({...serviceForm, description: e.target.value})}
                placeholder="Descripción del servicio..."
                className="bg-[#0A0A0A] border-gold/30 mt-1 resize-none"
                rows={2}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Precio (₲) *</Label>
                <Input 
                  type="number"
                  value={serviceForm.price || ''}
                  onChange={(e) => setServiceForm({...serviceForm, price: parseFloat(e.target.value) || 0})}
                  placeholder="45000"
                  className="bg-[#0A0A0A] border-gold/30 mt-1"
                />
                <p className="text-xs text-muted-foreground mt-1">Guaraníes (₲)</p>
              </div>
              <div>
                <Label>Duración (min)</Label>
                <Select 
                  value={serviceForm.duration.toString()} 
                  onValueChange={(v) => setServiceForm({...serviceForm, duration: parseInt(v)})}
                >
                  <SelectTrigger className="bg-[#0A0A0A] border-gold/30 mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1A1A1A] border-gold/30">
                    {[15, 20, 30, 40, 45, 50, 60, 90].map(d => (
                      <SelectItem key={d} value={d.toString()}>{d} min</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            {/* Preview del precio */}
            {serviceForm.price > 0 && (
              <div className="bg-gold/10 rounded-lg p-3 text-center">
                <p className="text-sm text-muted-foreground">Vista previa del precio:</p>
                <p className="text-2xl font-bold text-gold">{formatPrice(serviceForm.price)}</p>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => store.closeServiceModal()}>Cancelar</Button>
            <Button className="bg-gold text-black hover:bg-gold-light" onClick={handleCreateService}>
              {store.editingService ? 'Guardar Cambios' : 'Crear Servicio'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// Owner Inventory View
function OwnerInventoryView() {
  const store = useStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [stockAdjust, setStockAdjust] = useState({ productId: '', amount: 0, type: 'add' as 'add' | 'subtract' })
  const [showStockModal, setShowStockModal] = useState(false)
  
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: 0,
    cost: 0,
    stock: 0,
    minStock: 5,
    category: '',
  })

  const filteredProducts = useMemo(() => {
    if (!searchQuery) return store.products
    const query = searchQuery.toLowerCase()
    return store.products.filter(p => 
      p.name.toLowerCase().includes(query) ||
      p.category?.toLowerCase().includes(query)
    )
  }, [store.products, searchQuery])

  // Abrir modal para editar producto
  const handleEditProduct = (product: typeof store.products[0]) => {
    setProductForm({
      name: product.name,
      description: product.description || '',
      price: product.price,
      cost: product.cost,
      stock: product.stock,
      minStock: product.minStock,
      category: product.category || '',
    })
    store.openProductModal(product)
  }

  const handleCreateProduct = () => {
    if (!productForm.name || productForm.price <= 0) {
      toast.error('Por favor completa nombre y precio')
      return
    }
    
    if (store.editingProduct) {
      // Actualizar producto existente
      store.updateProduct(store.editingProduct.id, {
        name: productForm.name,
        description: productForm.description || undefined,
        price: productForm.price,
        cost: productForm.cost,
        stock: productForm.stock,
        minStock: productForm.minStock,
        category: productForm.category || undefined,
      })
      toast.success('Producto actualizado exitosamente')
    } else {
      // Crear nuevo producto
      store.addProduct({
        shopId: 'shop1',
        name: productForm.name,
        description: productForm.description || undefined,
        price: productForm.price,
        cost: productForm.cost,
        stock: productForm.stock,
        minStock: productForm.minStock,
        category: productForm.category || undefined,
        isActive: true,
      })
      toast.success('Producto creado exitosamente')
    }
    
    store.closeProductModal()
    setProductForm({ name: '', description: '', price: 0, cost: 0, stock: 0, minStock: 5, category: '' })
  }

  const handleDeleteProduct = (id: string, name: string) => {
    if (confirm(`¿Estás seguro de eliminar "${name}"?`)) {
      store.deleteProduct(id)
      toast.success('Producto eliminado')
    }
  }

  // Actualizar stock
  const handleStockAdjust = () => {
    const product = store.products.find(p => p.id === stockAdjust.productId)
    if (!product) return
    
    const newStock = stockAdjust.type === 'add' 
      ? product.stock + stockAdjust.amount 
      : product.stock - stockAdjust.amount
    
    if (newStock < 0) {
      toast.error('El stock no puede ser negativo')
      return
    }
    
    store.updateProduct(stockAdjust.productId, { stock: newStock })
    toast.success(`Stock actualizado: ${product.stock} → ${newStock}`)
    setShowStockModal(false)
    setStockAdjust({ productId: '', amount: 0, type: 'add' })
  }

  const openStockModal = (productId: string) => {
    setStockAdjust({ productId, amount: 1, type: 'add' })
    setShowStockModal(true)
  }

  // Resetear formulario cuando se cierra el modal
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      store.closeProductModal()
      setProductForm({ name: '', description: '', price: 0, cost: 0, stock: 0, minStock: 5, category: '' })
    }
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Buscar productos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-muted border-gold/30"
          />
        </div>
        <Button onClick={() => store.openProductModal()} className="bg-gold text-black hover:bg-gold-light">
          <Plus className="w-4 h-4 mr-2" />
          Nuevo Producto
        </Button>
      </div>

      <Card className="bg-[#1A1A1A] border-gold/20">
        <ScrollArea className="h-[calc(100vh-280px)]">
          <Table>
            <TableHeader>
              <TableRow className="border-gold/20 hover:bg-muted/50">
                <TableHead className="text-gold">Producto</TableHead>
                <TableHead className="text-gold hidden md:table-cell">Categoría</TableHead>
                <TableHead className="text-gold">Precio</TableHead>
                <TableHead className="text-gold">Stock</TableHead>
                <TableHead className="text-gold hidden lg:table-cell">Estado</TableHead>
                <TableHead className="text-gold text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => (
                <TableRow key={product.id} className="border-gold/10 hover:bg-muted/30">
                  <TableCell>
                    <div>
                      <p className="font-medium">{product.name}</p>
                      {product.description && (
                        <p className="text-xs text-muted-foreground">{product.description}</p>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground hidden md:table-cell">{product.category || '-'}</TableCell>
                  <TableCell className="text-gold font-medium">₲{product.price.toLocaleString('es-PY')}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className={`font-bold ${product.stock <= product.minStock ? 'text-red-400' : 'text-white'}`}>
                        {product.stock}
                      </span>
                      {product.stock <= product.minStock && (
                        <AlertTriangle className="w-4 h-4 text-red-400" />
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <Badge className={product.stock <= product.minStock ? 'bg-red-500/20 text-red-400 border-red-500/30' : 'bg-green-500/20 text-green-400 border-green-500/30'}>
                      {product.stock <= product.minStock ? 'Stock Bajo' : 'OK'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-green-400 hover:bg-green-500/20"
                        onClick={() => openStockModal(product.id)}
                        title="Ajustar stock"
                      >
                        <Package className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-blue-400 hover:bg-blue-500/20"
                        onClick={() => handleEditProduct(product)}
                        title="Editar"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-red-400 hover:bg-red-500/20"
                        onClick={() => handleDeleteProduct(product.id, product.name)}
                        title="Eliminar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </Card>

      {/* Product Modal */}
      <Dialog open={store.isProductModalOpen} onOpenChange={handleOpenChange}>
        <DialogContent className="bg-[#1A1A1A] border-gold/30 text-white max-w-md">
          <DialogHeader>
            <DialogTitle className="text-gold">
              {store.editingProduct ? 'Editar Producto' : 'Nuevo Producto'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label>Nombre *</Label>
              <Input 
                value={productForm.name}
                onChange={(e) => setProductForm({...productForm, name: e.target.value})}
                placeholder="Nombre del producto"
                className="bg-[#0A0A0A] border-gold/30 mt-1"
              />
            </div>
            <div>
              <Label>Descripción</Label>
              <Input 
                value={productForm.description}
                onChange={(e) => setProductForm({...productForm, description: e.target.value})}
                placeholder="Descripción breve"
                className="bg-[#0A0A0A] border-gold/30 mt-1"
              />
            </div>
            <div>
              <Label>Categoría</Label>
              <Select 
                value={productForm.category} 
                onValueChange={(v) => setProductForm({...productForm, category: v})}
              >
                <SelectTrigger className="bg-[#0A0A0A] border-gold/30 mt-1">
                  <SelectValue placeholder="Seleccionar categoría" />
                </SelectTrigger>
                <SelectContent className="bg-[#1A1A1A] border-gold/30">
                  <SelectItem value="Ceras">Ceras</SelectItem>
                  <SelectItem value="Shampoos">Shampoos</SelectItem>
                  <SelectItem value="Aceites">Aceites</SelectItem>
                  <SelectItem value="After-Shave">After-Shave</SelectItem>
                  <SelectItem value="Sprays">Sprays</SelectItem>
                  <SelectItem value="Herramientas">Herramientas</SelectItem>
                  <SelectItem value="Otros">Otros</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Precio Venta (₲) *</Label>
                <Input 
                  type="number"
                  value={productForm.price || ''}
                  onChange={(e) => setProductForm({...productForm, price: parseFloat(e.target.value) || 0})}
                  placeholder="0"
                  className="bg-[#0A0A0A] border-gold/30 mt-1"
                />
              </div>
              <div>
                <Label>Costo (₲)</Label>
                <Input 
                  type="number"
                  value={productForm.cost || ''}
                  onChange={(e) => setProductForm({...productForm, cost: parseFloat(e.target.value) || 0})}
                  placeholder="0"
                  className="bg-[#0A0A0A] border-gold/30 mt-1"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Stock</Label>
                <Input 
                  type="number"
                  value={productForm.stock || ''}
                  onChange={(e) => setProductForm({...productForm, stock: parseInt(e.target.value) || 0})}
                  placeholder="0"
                  className="bg-[#0A0A0A] border-gold/30 mt-1"
                />
              </div>
              <div>
                <Label>Stock Mínimo</Label>
                <Input 
                  type="number"
                  value={productForm.minStock || ''}
                  onChange={(e) => setProductForm({...productForm, minStock: parseInt(e.target.value) || 5})}
                  placeholder="5"
                  className="bg-[#0A0A0A] border-gold/30 mt-1"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => store.closeProductModal()} className="border-gold/30">Cancelar</Button>
            <Button className="bg-gold text-black hover:bg-gold-light" onClick={handleCreateProduct}>
              {store.editingProduct ? 'Guardar Cambios' : 'Crear Producto'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Stock Adjust Modal */}
      <Dialog open={showStockModal} onOpenChange={setShowStockModal}>
        <DialogContent className="bg-[#1A1A1A] border-gold/30 text-white max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-gold">Ajustar Stock</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex gap-2">
              <Button
                variant={stockAdjust.type === 'add' ? 'default' : 'outline'}
                className={`flex-1 ${stockAdjust.type === 'add' ? 'bg-green-500 text-white' : 'border-gold/30'}`}
                onClick={() => setStockAdjust({...stockAdjust, type: 'add'})}
              >
                <Plus className="w-4 h-4 mr-1" /> Agregar
              </Button>
              <Button
                variant={stockAdjust.type === 'subtract' ? 'default' : 'outline'}
                className={`flex-1 ${stockAdjust.type === 'subtract' ? 'bg-red-500 text-white' : 'border-gold/30'}`}
                onClick={() => setStockAdjust({...stockAdjust, type: 'subtract'})}
              >
                <Minus className="w-4 h-4 mr-1" /> Quitar
              </Button>
            </div>
            <div>
              <Label>Cantidad</Label>
              <Input 
                type="number"
                min="1"
                value={stockAdjust.amount || ''}
                onChange={(e) => setStockAdjust({...stockAdjust, amount: parseInt(e.target.value) || 0})}
                className="bg-[#0A0A0A] border-gold/30 mt-1 text-center text-2xl font-bold"
              />
            </div>
            <div className="text-center text-sm text-muted-foreground">
              Stock actual: <span className="font-bold text-white">{store.products.find(p => p.id === stockAdjust.productId)?.stock || 0}</span>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowStockModal(false)} className="border-gold/30">Cancelar</Button>
            <Button className="bg-gold text-black hover:bg-gold-light" onClick={handleStockAdjust}>
              Confirmar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// Owner Reports View
function OwnerReportsView() {
  const store = useStore()
  
  const [period, setPeriod] = useState<'week' | 'month' | 'year'>('week')

  const completedAppointments = useMemo(() => {
    return store.appointments.filter(apt => apt.status === 'COMPLETED')
  }, [store.appointments])

  const totalRevenue = useMemo(() => {
    return completedAppointments.reduce((sum, apt) => sum + (apt.totalAmount || 0), 0)
  }, [completedAppointments])

  const averageTicket = useMemo(() => {
    return completedAppointments.length > 0 ? totalRevenue / completedAppointments.length : 0
  }, [completedAppointments, totalRevenue])

  const revenueByDay = useMemo(() => {
    const days = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']
    const start = startOfWeek(new Date(), { weekStartsOn: 1 })
    
    return days.map((day, index) => {
      const date = addDays(start, index)
      const dayAppointments = completedAppointments.filter(
        apt => isSameDay(parseISO(apt.date), date)
      )
      const revenue = dayAppointments.reduce((sum, apt) => sum + (apt.totalAmount || 0), 0)
      return { name: day, ingresos: revenue }
    })
  }, [completedAppointments])

  const barberPerformance = useMemo(() => {
    return store.barbers.map(barber => {
      const barberAppointments = completedAppointments.filter(apt => apt.barberId === barber.id)
      const revenue = barberAppointments.reduce((sum, apt) => sum + (apt.totalAmount || 0), 0)
      return {
        name: barber.name.split(' ')[0],
        citas: barberAppointments.length,
        ingresos: revenue / 10,
        rating: barber.rating || 80,
      }
    })
  }, [store.barbers, completedAppointments])

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Period Tabs */}
      <Tabs value={period} onValueChange={(v) => setPeriod(v as typeof period)}>
        <TabsList className="bg-[#1A1A1A]">
          <TabsTrigger value="week" className="data-[state=active]:bg-gold data-[state=active]:text-black">Semana</TabsTrigger>
          <TabsTrigger value="month" className="data-[state=active]:bg-gold data-[state=active]:text-black">Mes</TabsTrigger>
          <TabsTrigger value="year" className="data-[state=active]:bg-gold data-[state=active]:text-black">Año</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-[#1A1A1A] border-gold/20">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Ingresos Totales</p>
            <p className="text-2xl font-bold text-gold">${totalRevenue.toFixed(0)}</p>
          </CardContent>
        </Card>
        <Card className="bg-[#1A1A1A] border-gold/20">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Citas Completadas</p>
            <p className="text-2xl font-bold text-gold">{completedAppointments.length}</p>
          </CardContent>
        </Card>
        <Card className="bg-[#1A1A1A] border-gold/20">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Ticket Promedio</p>
            <p className="text-2xl font-bold text-gold">${averageTicket.toFixed(0)}</p>
          </CardContent>
        </Card>
        <Card className="bg-[#1A1A1A] border-gold/20">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Barberos Activos</p>
            <p className="text-2xl font-bold text-gold">{store.barbers.length}</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-[#1A1A1A] border-gold/20">
          <CardHeader>
            <CardTitle className="text-gold">Ingresos por Día</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueByDay}>
                  <defs>
                    <linearGradient id="colorIngresos" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="name" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid #D4AF37' }}
                  />
                  <Area type="monotone" dataKey="ingresos" stroke="#D4AF37" fillOpacity={1} fill="url(#colorIngresos)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1A1A1A] border-gold/20">
          <CardHeader>
            <CardTitle className="text-gold">Performance por Barbero</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={barberPerformance}>
                  <PolarGrid stroke="#333" />
                  <PolarAngleAxis dataKey="name" stroke="#888" />
                  <PolarRadiusAxis stroke="#888" />
                  <Radar name="Citas" dataKey="citas" stroke="#D4AF37" fill="#D4AF37" fillOpacity={0.3} />
                  <Radar name="Rating" dataKey="rating" stroke="#22c55e" fill="#22c55e" fillOpacity={0.3} />
                  <Legend />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid #D4AF37' }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// Owner Settings View
function OwnerSettingsView() {
  const store = useStore()
  
  return (
    <div className="space-y-6 p-4 md:p-6">
      <h2 className="text-2xl font-bold text-gold">Configuración</h2>

      <Tabs defaultValue="shop" className="w-full">
        <TabsList className="bg-[#1A1A1A] mb-4">
          <TabsTrigger value="shop" className="data-[state=active]:bg-gold data-[state=active]:text-black">Negocio</TabsTrigger>
          <TabsTrigger value="barbers" className="data-[state=active]:bg-gold data-[state=active]:text-black">Barberos</TabsTrigger>
          <TabsTrigger value="schedule" className="data-[state=active]:bg-gold data-[state=active]:text-black">Horarios</TabsTrigger>
        </TabsList>

        <TabsContent value="shop">
          <Card className="bg-[#1A1A1A] border-gold/20">
            <CardHeader>
              <CardTitle>Información del Negocio</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Nombre</Label>
                  <Input value={store.currentShop?.name} className="bg-[#0A0A0A] border-gold/30 mt-1" readOnly />
                </div>
                <div>
                  <Label>Teléfono</Label>
                  <Input value={store.currentShop?.phone} className="bg-[#0A0A0A] border-gold/30 mt-1" readOnly />
                </div>
                <div className="md:col-span-2">
                  <Label>Dirección</Label>
                  <Input value={store.currentShop?.address} className="bg-[#0A0A0A] border-gold/30 mt-1" readOnly />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="barbers">
          <Card className="bg-[#1A1A1A] border-gold/20">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Barberos ({store.barbers.length})</CardTitle>
              <Button 
                onClick={() => store.openBarberModal()}
                className="bg-gold text-black hover:bg-gold-light"
              >
                <Plus className="w-4 h-4 mr-2" />
                Nuevo Barbero
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {store.barbers.map(barber => (
                  <div 
                    key={barber.id} 
                    className={`flex items-center justify-between p-3 rounded-lg border transition-all ${
                      barber.isActive 
                        ? 'bg-[#0A0A0A] border-gold/20' 
                        : 'bg-[#0A0A0A]/50 border-gray-700 opacity-60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="w-12 h-12 border-2 border-emerald-500/30">
                        <AvatarFallback className="bg-emerald-500/20 text-emerald-400">
                          {barber.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-medium">{barber.name}</p>
                          {!barber.isActive && (
                            <Badge variant="outline" className="text-xs border-gray-500 text-gray-400">
                              Inactivo
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{barber.email}</p>
                        <p className="text-xs text-muted-foreground">{barber.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 text-sm">
                        <Star className="w-4 h-4 text-gold fill-gold" />
                        <span>{barber.rating || 4.8}</span>
                      </div>
                      <div className="flex gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-blue-400 hover:bg-blue-500/20"
                          onClick={() => store.openBarberModal(barber)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className={`h-8 w-8 ${barber.isActive ? 'text-yellow-400 hover:bg-yellow-500/20' : 'text-green-400 hover:bg-green-500/20'}`}
                          onClick={() => {
                            store.toggleBarberActive(barber.id)
                            toast.success(barber.isActive ? 'Barbero desactivado' : 'Barbero activado')
                          }}
                          title={barber.isActive ? 'Desactivar' : 'Activar'}
                        >
                          {barber.isActive ? <XCircle className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-red-400 hover:bg-red-500/20"
                          onClick={() => {
                            if (confirm('¿Estás seguro de eliminar este barbero?')) {
                              store.deleteBarber(barber.id)
                              toast.success('Barbero eliminado')
                            }
                          }}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
                {store.barbers.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <Scissors className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>No hay barberos registrados</p>
                    <p className="text-sm">Agrega tu primer barbero</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
          
          {/* Barber Modal */}
          <Dialog open={store.isBarberModalOpen} onOpenChange={(open) => !open && store.closeBarberModal()}>
            <DialogContent className="bg-[#1A1A1A] border-gold/30 text-white max-w-md">
              <DialogHeader>
                <DialogTitle className="text-gold">
                  {store.editingBarber ? 'Editar Barbero' : 'Nuevo Barbero'}
                </DialogTitle>
              </DialogHeader>
              <BarberForm />
            </DialogContent>
          </Dialog>
        </TabsContent>

        <TabsContent value="schedule">
          <Card className="bg-[#1A1A1A] border-gold/20">
            <CardHeader>
              <CardTitle>Horario de Atención</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Apertura</Label>
                  <Input value={store.currentShop?.openingTime} className="bg-[#0A0A0A] border-gold/30 mt-1" readOnly />
                </div>
                <div>
                  <Label>Cierre</Label>
                  <Input value={store.currentShop?.closingTime} className="bg-[#0A0A0A] border-gold/30 mt-1" readOnly />
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-4">Lunes a Sábado</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

// ==================== BARBER VIEWS ====================

const barberNavItems = [
  { id: 'agenda' as const, label: 'Mi Agenda', icon: <Calendar className="w-5 h-5" /> },
  { id: 'clients' as const, label: 'Mis Clientes', icon: <Users className="w-5 h-5" /> },
  { id: 'profile' as const, label: 'Perfil', icon: <UserCircle className="w-5 h-5" /> },
  { id: 'settings' as const, label: 'Config', icon: <Settings className="w-5 h-5" /> },
]

function BarberAgendaView() {
  const { appointments, currentUser, services, clients, updateAppointment } = useStore()
  const [weekOffset, setWeekOffset] = useState(0)

  const myAppointments = useMemo(() => {
    return appointments.filter(apt => apt.barberId === currentUser?.id)
  }, [appointments, currentUser])

  const todayAppointments = useMemo(() => {
    return myAppointments.filter(apt => isSameDay(parseISO(apt.date), new Date()))
  }, [myAppointments])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
      case 'CONFIRMED': return 'bg-green-500/20 text-green-400 border-green-500/30'
      case 'COMPLETED': return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'PENDING': return 'Pendiente'
      case 'CONFIRMED': return 'Confirmada'
      case 'COMPLETED': return 'Completada'
      default: return status
    }
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-[#1A1A1A] border-gold/20">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Citas Hoy</p>
            <p className="text-2xl font-bold text-gold">{todayAppointments.length}</p>
          </CardContent>
        </Card>
        <Card className="bg-[#1A1A1A] border-gold/20">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Esta Semana</p>
            <p className="text-2xl font-bold text-gold">{myAppointments.length}</p>
          </CardContent>
        </Card>
      </div>

      {/* Today's Appointments */}
      <Card className="bg-[#1A1A1A] border-gold/20">
        <CardHeader>
          <CardTitle className="text-gold">Mis Citas de Hoy</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-80">
            <div className="space-y-3">
              {todayAppointments.map((apt) => (
                <div
                  key={apt.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-gold/10"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-center min-w-[50px]">
                      <p className="text-sm font-bold text-gold">
                        {format(parseISO(apt.date), 'HH:mm')}
                      </p>
                    </div>
                    <Separator orientation="vertical" className="h-10 bg-gold/20" />
                    <div>
                      <p className="font-medium">{apt.client?.name}</p>
                      <p className="text-sm text-muted-foreground">{apt.service?.name}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getStatusColor(apt.status)}>
                      {getStatusLabel(apt.status)}
                    </Badge>
                    {apt.status === 'CONFIRMED' && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-blue-500 hover:bg-blue-500/20"
                        onClick={() => {
                          updateAppointment(apt.id, { status: 'COMPLETED', paymentStatus: 'PAID', totalAmount: apt.service?.price })
                          toast.success('Cita completada')
                        }}
                      >
                        <CheckCircle className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
              {todayAppointments.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  No tienes citas hoy
                </div>
              )}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}

function BarberClientsView() {
  const { appointments, currentUser, clients } = useStore()
  
  const myClients = useMemo(() => {
    const clientIds = new Set(
      appointments
        .filter(apt => apt.barberId === currentUser?.id)
        .map(apt => apt.clientId)
    )
    return clients.filter(c => clientIds.has(c.id))
  }, [appointments, currentUser, clients])

  return (
    <div className="space-y-6 p-4 md:p-6">
      <h2 className="text-2xl font-bold text-gold">Mis Clientes</h2>

      <Card className="bg-[#1A1A1A] border-gold/20">
        <ScrollArea className="h-[calc(100vh-250px)]">
          <div className="space-y-3 p-4">
            {myClients.map((client) => (
              <div key={client.id} className="flex items-center gap-3 p-3 bg-[#0A0A0A] rounded-lg">
                <Avatar className="w-10 h-10">
                  <AvatarFallback className="bg-blue-500/20 text-blue-400">
                    {client.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{client.name}</p>
                  <p className="text-sm text-muted-foreground">{client.phone}</p>
                </div>
              </div>
            ))}
            {myClients.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                No tienes clientes asignados
              </div>
            )}
          </div>
        </ScrollArea>
      </Card>
    </div>
  )
}

// Barber Form Component
function BarberForm() {
  const { editingBarber, addBarber, updateBarber, closeBarberModal } = useStore()
  
  const [form, setForm] = useState({
    name: editingBarber?.name || '',
    email: editingBarber?.email || '',
    phone: editingBarber?.phone || '',
    rating: editingBarber?.rating || 4.8,
  })

  const handleSubmit = () => {
    if (!form.name || !form.email) {
      toast.error('Nombre y email son requeridos')
      return
    }

    if (editingBarber) {
      updateBarber(editingBarber.id, form)
      toast.success('Barbero actualizado')
    } else {
      addBarber({
        ...form,
        role: 'BARBER',
        isActive: true,
      })
      toast.success('Barbero agregado')
    }
    closeBarberModal()
  }

  return (
    <div className="space-y-4 py-4">
      <div>
        <Label className="text-white">Nombre completo *</Label>
        <Input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Ej: Juan Pérez"
          className="bg-[#0A0A0A] border-gold/30 mt-1"
        />
      </div>
      <div>
        <Label className="text-white">Email *</Label>
        <Input
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="Ej: juan@barberkings.py"
          className="bg-[#0A0A0A] border-gold/30 mt-1"
        />
      </div>
      <div>
        <Label className="text-white">Teléfono</Label>
        <Input
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          placeholder="Ej: +595 981 123 456"
          className="bg-[#0A0A0A] border-gold/30 mt-1"
        />
      </div>
      <div>
        <Label className="text-white">Rating inicial</Label>
        <Input
          type="number"
          step="0.1"
          min="1"
          max="5"
          value={form.rating}
          onChange={(e) => setForm({ ...form, rating: parseFloat(e.target.value) || 4.8 })}
          className="bg-[#0A0A0A] border-gold/30 mt-1"
        />
      </div>
      <DialogFooter className="gap-2 mt-6">
        <Button variant="outline" onClick={closeBarberModal} className="border-gold/30">
          Cancelar
        </Button>
        <Button onClick={handleSubmit} className="bg-gold text-black hover:bg-gold-light">
          {editingBarber ? 'Guardar Cambios' : 'Agregar Barbero'}
        </Button>
      </DialogFooter>
    </div>
  )
}

function BarberProfileView() {
  const { currentUser } = useStore()
  
  return (
    <div className="min-h-screen pb-20 p-4">
      <div className="max-w-lg mx-auto">
        <h2 className="text-2xl font-bold text-gold mb-6">Mi Perfil</h2>

        <Card className="bg-[#1A1A1A] border-gold/20">
          <CardContent className="p-6 text-center">
            <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-emerald-500/30">
              <AvatarFallback className="bg-emerald-500/20 text-emerald-400 text-2xl">
                {currentUser?.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <h3 className="text-xl font-bold">{currentUser?.name}</h3>
            <p className="text-muted-foreground">{currentUser?.email}</p>
            <div className="flex items-center justify-center gap-1 mt-2">
              <Star className="w-5 h-5 text-gold fill-gold" />
              <span className="font-bold">{currentUser?.rating || 4.8}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// ==================== MAIN APP ====================

export default function BarberShopApp() {
  const store = useStore()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [isMobile, setIsMobile] = useState(false)

  // Detect mobile
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Show splash screen if no role selected
  if (store.showSplash || !store.selectedRole) {
    return <SplashScreen />
  }

  // Render based on role
  const renderContent = () => {
    // CLIENT VIEWS
    if (store.selectedRole === 'CLIENT') {
      switch (store.currentView) {
        case 'home': return <ClientHomeView />
        case 'appointments': return <ClientAppointmentsView />
        case 'profile': return <ClientProfileView />
        case 'settings': return <OwnerSettingsView />
        default: return <ClientHomeView />
      }
    }

    // BARBER VIEWS
    if (store.selectedRole === 'BARBER') {
      switch (store.currentView) {
        case 'agenda': return <BarberAgendaView />
        case 'clients': return <BarberClientsView />
        case 'profile': return <BarberProfileView />
        case 'settings': return <OwnerSettingsView />
        default: return <BarberAgendaView />
      }
    }

    // OWNER VIEWS
    switch (store.currentView) {
      case 'dashboard': return <OwnerDashboardView />
      case 'calendar': return <OwnerCalendarView />
      case 'clients': return <OwnerClientsView />
      case 'services': return <OwnerServicesView />
      case 'inventory': return <OwnerInventoryView />
      case 'reports': return <OwnerReportsView />
      case 'settings': return <OwnerSettingsView />
      default: return <OwnerDashboardView />
    }
  }

  // Get navigation items based on role
  const getNavItems = () => {
    if (store.selectedRole === 'CLIENT') return clientNavItems
    if (store.selectedRole === 'BARBER') return barberNavItems
    return ownerNavItems
  }

  const navItems = getNavItems()

  // Theme colors based on role
  const getRoleColor = () => {
    switch (store.selectedRole) {
      case 'CLIENT': return 'blue'
      case 'BARBER': return 'emerald'
      default: return 'gold'
    }
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      {/* Desktop Sidebar - Only for Owner */}
      {!isMobile && store.selectedRole === 'OWNER' && (
        <motion.aside
          initial={{ x: -100 }}
          animate={{ x: 0 }}
          className={`fixed top-0 left-0 h-full bg-[#0A0A0A] border-r border-gold/20 z-50 transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-16'}`}
        >
          <div className="p-4 border-b border-gold/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
                <Scissors className="w-6 h-6 text-black" />
              </div>
              {sidebarOpen && (
                <div>
                  <h1 className="font-bold text-lg text-gold">Barber Kings</h1>
                  <p className="text-xs text-muted-foreground">Panel Admin</p>
                </div>
              )}
            </div>
          </div>

          <nav className="p-2 mt-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => store.setCurrentView(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                  store.currentView === item.id
                    ? 'bg-gold/20 text-gold border border-gold/30'
                    : 'text-muted-foreground hover:bg-muted hover:text-white'
                }`}
              >
                {item.icon}
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            ))}
          </nav>

          {sidebarOpen && (
            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gold/20">
              <div className="flex items-center gap-3">
                <Avatar className="w-10 h-10 border-2 border-gold/30">
                  <AvatarFallback className="bg-gold/20 text-gold">
                    {store.currentUser?.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{store.currentUser?.name}</p>
                  <p className="text-xs text-muted-foreground">{store.currentUser?.role}</p>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-muted-foreground hover:text-gold"
                  onClick={() => store.logout()}
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </motion.aside>
      )}

      {/* Main Content */}
      <main className={`${!isMobile && store.selectedRole === 'OWNER' ? (sidebarOpen ? 'ml-64' : 'ml-16') : ''} ${isMobile ? 'pb-20' : ''} transition-all duration-300`}>
        {/* Header - Only for Owner on Desktop */}
        {!isMobile && store.selectedRole === 'OWNER' && (
          <header className="sticky top-0 z-40 bg-[#0A0A0A]/80 backdrop-blur-lg border-b border-gold/20">
            <div className="flex items-center justify-between px-6 py-4">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="text-muted-foreground hover:text-gold"
                >
                  {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </Button>
                <div>
                  <h2 className="text-xl font-bold">
                    {navItems.find(i => i.id === store.currentView)?.label}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {format(new Date(), "EEEE, d 'de' MMMM", { locale: es })}
                  </p>
                </div>
              </div>
            </div>
          </header>
        )}

        {/* Mobile Header */}
        {isMobile && (
          <header className="sticky top-0 z-40 bg-[#0A0A0A] border-b border-gold/20 px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
                  <Scissors className="w-4 h-4 text-black" />
                </div>
                <div>
                  <h1 className="font-bold text-gold">Barber Kings</h1>
                  <p className="text-xs text-muted-foreground">
                    {store.selectedRole === 'CLIENT' ? 'Cliente' : store.selectedRole === 'BARBER' ? 'Barbero' : 'Admin'}
                  </p>
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-muted-foreground hover:text-gold"
                onClick={() => store.logout()}
              >
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </header>
        )}

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={store.currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Mobile Bottom Navigation */}
      {isMobile && (
        <motion.nav
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-0 left-0 right-0 bg-[#0A0A0A] border-t border-gold/20 z-50"
        >
          <div className="grid grid-cols-4 gap-1 p-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => store.setCurrentView(item.id)}
                className={`flex flex-col items-center gap-1 py-2 px-3 rounded-lg transition-all ${
                  store.currentView === item.id
                    ? store.selectedRole === 'CLIENT' 
                      ? 'text-blue-400 bg-blue-500/10' 
                      : store.selectedRole === 'BARBER'
                        ? 'text-emerald-400 bg-emerald-500/10'
                        : 'text-gold bg-gold/10'
                    : 'text-muted-foreground hover:text-white'
                }`}
              >
                {item.icon}
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            ))}
          </div>
        </motion.nav>
      )}
    </div>
  )
}
