import { create } from 'zustand'

// Types
export type UserRole = 'OWNER' | 'BARBER' | 'CLIENT' | 'ADMIN'
export type AppointmentStatus = 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW'
export type PaymentMethod = 'CASH' | 'TIGO_MONEY' | 'PERSONAL_PAY' | 'CREDIT_CARD' | 'DEBIT_CARD' | 'TRANSFER'
export type PaymentStatus = 'PENDING' | 'PAID' | 'REFUNDED'
export type SubscriptionPlan = 'BASIC' | 'PROFESSIONAL' | 'MULTI'

// Promoción types
export type PromotionType = 'FIRST_BOOKING' | 'APP_REGISTER' | 'LOYALTY' | 'CUSTOM'
export type PromotionStatus = 'ACTIVE' | 'PAUSED' | 'EXPIRED'

export interface Promotion {
  id: string
  shopId: string
  name: string
  description: string
  type: PromotionType
  discountPercent: number
  discountAmount?: number
  code?: string
  minPurchase?: number
  maxUses?: number
  currentUses: number
  validFrom: string
  validUntil: string
  status: PromotionStatus
  isActive: boolean
}

export interface User {
  id: string
  email: string
  phone?: string
  name: string
  role: UserRole
  avatar?: string
  isActive: boolean
  rating?: number
  isFirstBooking?: boolean
  registeredAt?: string
}

export interface BarberShop {
  id: string
  name: string
  slug: string
  description?: string
  address: string
  city: string
  phone: string
  whatsapp?: string
  logo?: string
  coverImage?: string
  openingTime: string
  closingTime: string
  workingDays: string
  isActive: boolean
  subscriptionPlan: SubscriptionPlan
  subscriptionEnd?: string
  rating?: number
  totalReviews?: number
  image?: string
}

export interface Service {
  id: string
  shopId: string
  name: string
  description?: string
  price: number
  duration: number
  isActive: boolean
  icon?: string
}

export interface Product {
  id: string
  shopId: string
  name: string
  description?: string
  price: number
  cost: number
  stock: number
  minStock: number
  category?: string
  isActive: boolean
}

export interface ClientProfile {
  id: string
  shopId: string
  name: string
  phone: string
  email?: string
  notes?: string
  favoriteBarberId?: string
  favoriteBarber?: User
  createdAt: string
}

export interface Appointment {
  id: string
  shopId: string
  clientId: string
  barberId: string
  serviceId: string
  date: string
  status: AppointmentStatus
  notes?: string
  paymentMethod?: PaymentMethod
  paymentStatus: PaymentStatus
  totalAmount?: number
  client?: ClientProfile
  barber?: User
  service?: Service
  shop?: BarberShop
  confirmationCode?: string
}

export interface SaleItem {
  id: string
  productId: string
  quantity: number
  price: number
  product?: Product
}

export interface Sale {
  id: string
  shopId: string
  clientId?: string
  barberId?: string
  total: number
  paymentMethod: PaymentMethod
  notes?: string
  createdAt: string
  items: SaleItem[]
}

export interface BarberShopEmployee {
  id: string
  shopId: string
  userId: string
  isActive: boolean
  user?: User
}

// View types for different roles
export type OwnerViewType = 'dashboard' | 'calendar' | 'clients' | 'services' | 'inventory' | 'reports' | 'settings'
export type BarberViewType = 'agenda' | 'clients' | 'profile' | 'settings'
export type ClientViewType = 'home' | 'appointments' | 'profile' | 'settings'
export type ViewType = OwnerViewType | BarberViewType | ClientViewType

// Booking flow steps
export type BookingStep = 1 | 2 | 3 | 4

// Demo BarberShops
const demoShops: BarberShop[] = [
  {
    id: 'shop1',
    name: 'Barber Kings Centro',
    slug: 'barber-kings-centro',
    description: 'La barbería original en el corazón de Asunción. Estilo, calidad y tradición desde 2015.',
    address: 'Av. Santa Teresa 1545, Centro',
    city: 'Asunción',
    phone: '+595 21 123 456',
    whatsapp: '+595 981 000 000',
    openingTime: '09:00',
    closingTime: '19:00',
    workingDays: '1,2,3,4,5,6',
    isActive: true,
    subscriptionPlan: 'PROFESSIONAL',
    rating: 4.8,
    totalReviews: 234,
    image: '/barbershop1.jpg'
  },
  {
    id: 'shop2',
    name: 'Barber Kings Villa Morra',
    slug: 'barber-kings-villa-morra',
    description: 'Nuestra sede premium en Villa Morra. El mejor ambiente y los mejores barberos.',
    address: 'Av. San Martín 2050, Villa Morra',
    city: 'Asunción',
    phone: '+595 21 456 789',
    whatsapp: '+595 982 000 000',
    openingTime: '10:00',
    closingTime: '20:00',
    workingDays: '1,2,3,4,5,6',
    isActive: true,
    subscriptionPlan: 'PROFESSIONAL',
    rating: 4.9,
    totalReviews: 187,
    image: '/barbershop2.jpg'
  }
]

// Demo Barbers with ratings
const demoBarbers: User[] = [
  { id: 'b1', email: 'carlos@barberkings.py', phone: '+595 981 123 456', name: 'Carlos Martínez', role: 'BARBER', isActive: true, avatar: '', rating: 4.9 },
  { id: 'b2', email: 'miguel@barberkings.py', phone: '+595 982 234 567', name: 'Miguel Rodríguez', role: 'BARBER', isActive: true, avatar: '', rating: 4.7 },
  { id: 'b3', email: 'rodrigo@barberkings.py', phone: '+595 983 345 678', name: 'Rodrigo Fernández', role: 'BARBER', isActive: true, avatar: '', rating: 4.8 },
  { id: 'b4', email: 'diego@barberkings.py', phone: '+595 984 456 789', name: 'Diego Solano', role: 'BARBER', isActive: true, avatar: '', rating: 4.6 },
  { id: 'b5', email: 'andres@barberkings.py', phone: '+595 985 567 890', name: 'Andrés Pérez', role: 'BARBER', isActive: true, avatar: '', rating: 4.8 },
]

const demoOwner: User = {
  id: 'owner1',
  email: 'admin@barberkings.py',
  phone: '+595 991 000 111',
  name: 'Juan Carlos Acosta',
  role: 'OWNER',
  isActive: true,
}

const demoClient: User = {
  id: 'client1',
  email: 'cliente@gmail.com',
  phone: '+595 991 222 333',
  name: 'Pedro Gómez',
  role: 'CLIENT',
  isActive: true,
}

const demoBarberUser: User = {
  id: 'b1',
  email: 'carlos@barberkings.py',
  phone: '+595 981 123 456',
  name: 'Carlos Martínez',
  role: 'BARBER',
  isActive: true,
  avatar: '',
  rating: 4.9
}

// Demo Promociones
const demoPromotions: Promotion[] = [
  {
    id: 'promo1',
    shopId: 'shop1',
    name: '¡Primera Reserva!',
    description: '20% de descuento en tu primera reserva al registrarte en la app',
    type: 'FIRST_BOOKING',
    discountPercent: 20,
    maxUses: 1000,
    currentUses: 45,
    validFrom: '2024-01-01',
    validUntil: '2025-12-31',
    status: 'ACTIVE',
    isActive: true
  },
  {
    id: 'promo2',
    shopId: 'shop1',
    name: 'Cliente Frecuente',
    description: '10% de descuento por ser cliente frecuente (más de 5 visitas)',
    type: 'LOYALTY',
    discountPercent: 10,
    maxUses: 500,
    currentUses: 23,
    validFrom: '2024-01-01',
    validUntil: '2025-12-31',
    status: 'ACTIVE',
    isActive: true
  },
  {
    id: 'promo3',
    shopId: 'shop1',
    name: 'Promo Viernes',
    description: '15% de descuento todos los viernes',
    type: 'CUSTOM',
    discountPercent: 15,
    code: 'VIERNES15',
    validFrom: '2024-01-01',
    validUntil: '2025-12-31',
    status: 'ACTIVE',
    isActive: true,
    currentUses: 12
  }
]

// Precios en Guaraníes (GS) - Tipo de cambio aproximado: 1 USD = 7,500 GS
const demoServices: Service[] = [
  { id: 's1', shopId: 'shop1', name: 'Corte Clásico', description: 'Corte tradicional con tijera y máquina', price: 45000, duration: 30, isActive: true, icon: 'scissors' },
  { id: 's2', shopId: 'shop1', name: 'Fade Premium', description: 'Degradado moderno con máquina profesional', price: 60000, duration: 40, isActive: true, icon: 'sparkles' },
  { id: 's3', shopId: 'shop1', name: 'Barba Completa', description: 'Recorte y perfilado de barba con toalla caliente', price: 30000, duration: 20, isActive: true, icon: 'beard' },
  { id: 's4', shopId: 'shop1', name: 'Corte + Barba', description: 'El combo completo para lucir impecable', price: 75000, duration: 50, isActive: true, icon: 'crown' },
  { id: 's5', shopId: 'shop1', name: 'Afeitado Clásico', description: 'Afeitado con navaja y toalla caliente', price: 35000, duration: 25, isActive: true, icon: 'razor' },
  { id: 's6', shopId: 'shop1', name: 'Diseño de Cejas', description: 'Perfilado y depilación profesional', price: 25000, duration: 15, isActive: true, icon: 'eye' },
  { id: 's7', shopId: 'shop1', name: 'Tinte de Cabello', description: 'Coloración profesional con productos premium', price: 120000, duration: 60, isActive: true, icon: 'palette' },
  { id: 's8', shopId: 'shop1', name: 'Tratamiento Capilar', description: 'Hidratación profunda con masaje', price: 80000, duration: 45, isActive: true, icon: 'droplet' },
  { id: 's9', shopId: 'shop1', name: 'Corte Niño', description: 'Para menores de 12 años', price: 30000, duration: 25, isActive: true, icon: 'baby' },
  { id: 's10', shopId: 'shop1', name: 'Fade + Diseño', description: 'Degradado con diseño personalizado', price: 85000, duration: 50, isActive: true, icon: 'sparkles' },
  { id: 's11', shopId: 'shop1', name: 'Mullet Paraguayo', description: 'El estilo trending de Paraguay', price: 65000, duration: 40, isActive: true, icon: 'zap' },
  { id: 's12', shopId: 'shop1', name: 'Limpieza Facial', description: 'Exfoliación y mascarilla hidratante', price: 55000, duration: 30, isActive: true, icon: 'sparkles' },
]

const demoProducts: Product[] = [
  { id: 'p1', shopId: 'shop1', name: 'Cera Modeladora Premium', description: 'Fijación fuerte, acabado mate', price: 12, cost: 6, stock: 25, minStock: 5, category: 'Ceras', isActive: true },
  { id: 'p2', shopId: 'shop1', name: 'Pomada Classic', description: 'Fijación media, brillo natural', price: 10, cost: 5, stock: 18, minStock: 5, category: 'Ceras', isActive: true },
  { id: 'p3', shopId: 'shop1', name: 'Shampoo Anticaspa', description: 'Para cuero cabelludo sensible', price: 8, cost: 4, stock: 15, minStock: 3, category: 'Shampoos', isActive: true },
  { id: 'p4', shopId: 'shop1', name: 'Aceite para Barba', description: 'Nutre y suaviza la barba', price: 15, cost: 7, stock: 12, minStock: 3, category: 'Aceites', isActive: true },
  { id: 'p5', shopId: 'shop1', name: 'Bálsamo After-Shave', description: 'Calma la piel después del afeitado', price: 10, cost: 5, stock: 8, minStock: 3, category: 'After-Shave', isActive: true },
  { id: 'p6', shopId: 'shop1', name: 'Tijeras Profesionales', description: 'Acero inoxidable japonés', price: 45, cost: 25, stock: 3, minStock: 2, category: 'Herramientas', isActive: true },
  { id: 'p7', shopId: 'shop1', name: 'Peine de Madera', description: 'Anti-estática, madera de sándalo', price: 5, cost: 2, stock: 30, minStock: 10, category: 'Herramientas', isActive: true },
  { id: 'p8', shopId: 'shop1', name: 'Spray Fijador', description: 'Fijación extra fuerte', price: 8, cost: 3, stock: 4, minStock: 5, category: 'Sprays', isActive: true },
]

const demoClients: ClientProfile[] = [
  { id: 'c1', shopId: 'shop1', name: 'Roberto Gamarra', phone: '+595 981 111 222', email: 'roberto@gmail.com', notes: 'Prefiere corte bajo', favoriteBarberId: 'b1', createdAt: '2024-01-15' },
  { id: 'c2', shopId: 'shop1', name: 'Fernando Aranda', phone: '+595 982 222 333', email: 'fernando@hotmail.com', notes: 'Alergia a ciertos productos', favoriteBarberId: 'b2', createdAt: '2024-02-20' },
  { id: 'c3', shopId: 'shop1', name: 'Diego Vera', phone: '+595 983 333 444', notes: 'Cliente frecuente', favoriteBarberId: 'b1', createdAt: '2024-03-10' },
  { id: 'c4', shopId: 'shop1', name: 'Oscar Benítez', phone: '+595 984 444 555', email: 'oscarb@gmail.com', createdAt: '2024-03-15' },
  { id: 'c5', shopId: 'shop1', name: 'Marcelo Candia', phone: '+595 985 555 666', notes: 'Siempre pide fade', favoriteBarberId: 'b3', createdAt: '2024-04-01' },
  { id: 'c6', shopId: 'shop1', name: 'Andrés Franco', phone: '+595 986 666 777', email: 'andres.franco@gmail.com', createdAt: '2024-04-10' },
  { id: 'c7', shopId: 'shop1', name: 'Luis Caballero', phone: '+595 987 777 888', notes: 'Prefiere sábados por la mañana', createdAt: '2024-04-20' },
  { id: 'c8', shopId: 'shop1', name: 'Pablo Sosa', phone: '+595 988 888 999', favoriteBarberId: 'b2', createdAt: '2024-05-01' },
  { id: 'c9', shopId: 'shop1', name: 'Eduardo Mendoza', phone: '+595 989 999 000', email: 'edu.mendoza@hotmail.com', createdAt: '2024-05-10' },
  { id: 'c10', shopId: 'shop1', name: 'Ramón Ortiz', phone: '+595 980 000 111', notes: 'Cliente VIP', favoriteBarberId: 'b1', createdAt: '2024-05-15' },
  { id: 'c11', shopId: 'shop1', name: 'Javier Duarte', phone: '+595 991 111 222', createdAt: '2024-05-20' },
  { id: 'c12', shopId: 'shop1', name: 'César Riveros', phone: '+595 992 222 333', email: 'cesar.r@gmail.com', notes: 'Siempre trae a su hijo', createdAt: '2024-06-01' },
  { id: 'c13', shopId: 'shop1', name: 'Hugo Ayala', phone: '+595 993 333 444', favoriteBarberId: 'b3', createdAt: '2024-06-10' },
  { id: 'c14', shopId: 'shop1', name: 'Gustavo Samaniego', phone: '+595 994 444 555', notes: 'Prefiere tarde', createdAt: '2024-06-15' },
  { id: 'c15', shopId: 'shop1', name: 'Nicolás Amarilla', phone: '+595 995 555 666', email: 'nico.amarilla@gmail.com', createdAt: '2024-06-20' },
]

// Generate appointments for current week
const generateWeekAppointments = (): Appointment[] => {
  const appointments: Appointment[] = []
  const today = new Date()
  const startOfWeek = new Date(today)
  startOfWeek.setDate(today.getDate() - today.getDay() + 1) // Monday

  const statuses: AppointmentStatus[] = ['PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED']
  const paymentMethods: PaymentMethod[] = ['CASH', 'TIGO_MONEY', 'PERSONAL_PAY', 'CREDIT_CARD']

  let idCounter = 1

  // Generate appointments for each day of the week
  for (let day = 0; day < 7; day++) {
    const date = new Date(startOfWeek)
    date.setDate(startOfWeek.getDate() + day)

    // Skip Sunday
    if (date.getDay() === 0) continue

    // Generate 8-12 appointments per day
    const numAppointments = 8 + Math.floor(Math.random() * 5)

    for (let i = 0; i < numAppointments; i++) {
      const hour = 9 + Math.floor(Math.random() * 10)
      const minute = Math.random() > 0.5 ? 0 : 30
      const client = demoClients[Math.floor(Math.random() * demoClients.length)]
      const barber = demoBarbers[Math.floor(Math.random() * demoBarbers.length)]
      const service = demoServices[Math.floor(Math.random() * demoServices.length)]
      const shop = demoShops[Math.floor(Math.random() * demoShops.length)]
      const status = statuses[Math.floor(Math.random() * statuses.length)]

      const appointmentDate = new Date(date)
      appointmentDate.setHours(hour, minute, 0, 0)

      // Past appointments are more likely to be completed
      let finalStatus = status
      if (appointmentDate < today && status === 'PENDING') {
        finalStatus = Math.random() > 0.2 ? 'COMPLETED' : 'NO_SHOW'
      }

      appointments.push({
        id: `apt${idCounter++}`,
        shopId: shop.id,
        clientId: client.id,
        barberId: barber.id,
        serviceId: service.id,
        date: appointmentDate.toISOString(),
        status: finalStatus,
        paymentMethod: finalStatus === 'COMPLETED' ? paymentMethods[Math.floor(Math.random() * paymentMethods.length)] : undefined,
        paymentStatus: finalStatus === 'COMPLETED' ? 'PAID' : 'PENDING',
        totalAmount: finalStatus === 'COMPLETED' ? service.price : undefined,
        client,
        barber,
        service,
        shop,
        confirmationCode: `BK${String(idCounter).padStart(6, '0')}`,
      })
    }
  }

  return appointments.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
}

const demoAppointments = generateWeekAppointments()

const demoEmployees: BarberShopEmployee[] = [
  { id: 'e1', shopId: 'shop1', userId: 'b1', isActive: true, user: demoBarbers[0] },
  { id: 'e2', shopId: 'shop1', userId: 'b2', isActive: true, user: demoBarbers[1] },
  { id: 'e3', shopId: 'shop1', userId: 'b3', isActive: true, user: demoBarbers[2] },
  { id: 'e4', shopId: 'shop2', userId: 'b4', isActive: true, user: demoBarbers[3] },
  { id: 'e5', shopId: 'shop2', userId: 'b5', isActive: true, user: demoBarbers[4] },
]

// Store State
interface AppState {
  // Role Selection (Splash Screen)
  showSplash: boolean
  selectedRole: UserRole | null
  
  // Auth
  currentUser: User | null
  isAuthenticated: boolean
  
  // Shop
  shops: BarberShop[]
  currentShop: BarberShop | null
  employees: BarberShopEmployee[]
  barbers: User[]
  
  // Data
  services: Service[]
  products: Product[]
  clients: ClientProfile[]
  appointments: Appointment[]
  promotions: Promotion[]
  
  // UI
  currentView: ViewType
  selectedBarber: User | null
  selectedDate: Date
  sidebarOpen: boolean
  
  // Booking Flow (Client)
  currentBookingStep: BookingStep
  selectedBarbershop: BarberShop | null
  selectedService: Service | null
  selectedBarberForBooking: User | null
  selectedTime: string | null
  bookingNotes: string
  appliedPromotion: Promotion | null
  promotionCode: string
  discountAmount: number
  
  // Modals
  isAppointmentModalOpen: boolean
  isClientModalOpen: boolean
  isProductModalOpen: boolean
  isServiceModalOpen: boolean
  isSaleModalOpen: boolean
  isPromotionModalOpen: boolean
  editingAppointment: Appointment | null
  editingClient: ClientProfile | null
  editingProduct: Product | null
  editingService: Service | null
  editingPromotion: Promotion | null
  
  // Role Selection Actions
  selectRole: (role: UserRole) => void
  setShowSplash: (show: boolean) => void
  
  // Auth Actions
  login: (email: string, password: string) => boolean
  logout: () => void
  switchRole: (role: UserRole) => void
  setCurrentView: (view: ViewType) => void
  setSelectedBarber: (barber: User | null) => void
  setSelectedDate: (date: Date) => void
  setSidebarOpen: (open: boolean) => void
  
  // Booking Flow Actions
  setBookingStep: (step: BookingStep) => void
  setSelectedBarbershop: (shop: BarberShop | null) => void
  setSelectedService: (service: Service | null) => void
  setSelectedBarberForBooking: (barber: User | null) => void
  setSelectedTime: (time: string | null) => void
  setBookingNotes: (notes: string) => void
  resetBooking: () => void
  confirmBooking: () => string | null
  setPromotionCode: (code: string) => void
  applyPromotion: (code: string) => boolean
  removePromotion: () => void
  getAvailablePromotion: () => Promotion | null
  
  // Modal actions
  openAppointmentModal: (appointment?: Appointment) => void
  closeAppointmentModal: () => void
  openClientModal: (client?: ClientProfile) => void
  closeClientModal: () => void
  openProductModal: (product?: Product) => void
  closeProductModal: () => void
  openServiceModal: (service?: Service) => void
  closeServiceModal: () => void
  openSaleModal: () => void
  closeSaleModal: () => void
  openPromotionModal: (promotion?: Promotion) => void
  closePromotionModal: () => void
  
  // CRUD actions
  addAppointment: (appointment: Omit<Appointment, 'id'>) => void
  updateAppointment: (id: string, data: Partial<Appointment>) => void
  deleteAppointment: (id: string) => void
  cancelAppointment: (id: string) => void
  
  addClient: (client: Omit<ClientProfile, 'id' | 'createdAt'>) => void
  updateClient: (id: string, data: Partial<ClientProfile>) => void
  deleteClient: (id: string) => void
  
  addProduct: (product: Omit<Product, 'id'>) => void
  updateProduct: (id: string, data: Partial<Product>) => void
  deleteProduct: (id: string) => void
  
  addService: (service: Omit<Service, 'id'>) => void
  updateService: (id: string, data: Partial<Service>) => void
  deleteService: (id: string) => void
  
  // Barber CRUD
  addBarber: (barber: Omit<User, 'id'>) => void
  updateBarber: (id: string, data: Partial<User>) => void
  deleteBarber: (id: string) => void
  toggleBarberActive: (id: string) => void
  
  // Barber Modal
  isBarberModalOpen: boolean
  editingBarber: User | null
  openBarberModal: (barber?: User) => void
  closeBarberModal: () => void
  
  // Promotion CRUD
  addPromotion: (promotion: Omit<Promotion, 'id'>) => void
  updatePromotion: (id: string, data: Partial<Promotion>) => void
  deletePromotion: (id: string) => void
  togglePromotionActive: (id: string) => void
}

export const useStore = create<AppState>((set, get) => ({
  // Initial state - Start with splash screen
  showSplash: true,
  selectedRole: null,
  currentUser: null,
  isAuthenticated: false,
  shops: demoShops,
  currentShop: demoShops[0],
  employees: demoEmployees,
  barbers: demoBarbers,
  services: demoServices,
  products: demoProducts,
  clients: demoClients,
  appointments: demoAppointments,
  promotions: demoPromotions,
  currentView: 'dashboard',
  selectedBarber: null,
  selectedDate: new Date(),
  sidebarOpen: true,
  
  // Booking Flow
  currentBookingStep: 1,
  selectedBarbershop: null,
  selectedService: null,
  selectedBarberForBooking: null,
  selectedTime: null,
  bookingNotes: '',
  appliedPromotion: null,
  promotionCode: '',
  discountAmount: 0,
  
  // Modals
  isAppointmentModalOpen: false,
  isClientModalOpen: false,
  isProductModalOpen: false,
  isServiceModalOpen: false,
  isSaleModalOpen: false,
  isPromotionModalOpen: false,
  isBarberModalOpen: false,
  editingAppointment: null,
  editingClient: null,
  editingProduct: null,
  editingService: null,
  editingPromotion: null,
  editingBarber: null,
  
  // Role Selection Actions
  selectRole: (role) => {
    let user: User
    switch (role) {
      case 'OWNER':
        user = demoOwner
        break
      case 'BARBER':
        user = demoBarberUser
        break
      case 'CLIENT':
        user = demoClient
        break
      default:
        user = demoOwner
    }
    set({ 
      selectedRole: role, 
      currentUser: user, 
      isAuthenticated: true,
      showSplash: false,
      currentView: role === 'CLIENT' ? 'home' : role === 'BARBER' ? 'agenda' : 'dashboard'
    })
  },
  
  setShowSplash: (show) => set({ showSplash: show }),
  
  // Auth actions
  login: (email, password) => {
    // Simulated login
    if (email && password) {
      set({ currentUser: demoOwner, isAuthenticated: true, showSplash: false })
      return true
    }
    return false
  },
  
  logout: () => {
    set({ 
      currentUser: null, 
      isAuthenticated: false, 
      showSplash: true,
      selectedRole: null,
      currentBookingStep: 1,
      selectedBarbershop: null,
      selectedService: null,
      selectedBarberForBooking: null,
      selectedTime: null,
      bookingNotes: '',
    })
  },
  
  switchRole: (role) => {
    const { currentUser } = get()
    if (currentUser) {
      set({ currentUser: { ...currentUser, role } })
    }
  },
  
  // Navigation
  setCurrentView: (view) => set({ currentView: view }),
  setSelectedBarber: (barber) => set({ selectedBarber: barber }),
  setSelectedDate: (date) => set({ selectedDate: date }),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  
  // Booking Flow Actions
  setBookingStep: (step) => set({ currentBookingStep: step }),
  setSelectedBarbershop: (shop) => set({ selectedBarbershop: shop }),
  setSelectedService: (service) => set({ selectedService: service }),
  setSelectedBarberForBooking: (barber) => set({ selectedBarberForBooking: barber }),
  setSelectedTime: (time) => set({ selectedTime: time }),
  setBookingNotes: (notes) => set({ bookingNotes: notes }),
  
  resetBooking: () => set({
    currentBookingStep: 1,
    selectedBarbershop: null,
    selectedService: null,
    selectedBarberForBooking: null,
    selectedTime: null,
    bookingNotes: '',
  }),
  
  confirmBooking: () => {
    const state = get()
    const { selectedBarbershop, selectedService, selectedBarberForBooking, selectedTime, selectedDate, bookingNotes, currentUser } = state
    
    if (!selectedBarbershop || !selectedService || !selectedBarberForBooking || !selectedTime) {
      return null
    }
    
    const confirmationCode = `BK${String(Date.now()).slice(-6)}`
    
    // Create date from selected date and time
    const [hours, minutes] = selectedTime.split(':').map(Number)
    const appointmentDate = new Date(selectedDate)
    appointmentDate.setHours(hours, minutes, 0, 0)
    
    const newAppointment: Appointment = {
      id: `apt${Date.now()}`,
      shopId: selectedBarbershop.id,
      clientId: currentUser?.id || 'client1',
      barberId: selectedBarberForBooking.id,
      serviceId: selectedService.id,
      date: appointmentDate.toISOString(),
      status: 'CONFIRMED',
      notes: bookingNotes,
      paymentStatus: 'PENDING',
      client: {
        id: currentUser?.id || 'client1',
        shopId: selectedBarbershop.id,
        name: currentUser?.name || 'Cliente',
        phone: currentUser?.phone || '',
        email: currentUser?.email,
        createdAt: new Date().toISOString(),
      },
      barber: selectedBarberForBooking,
      service: selectedService,
      shop: selectedBarbershop,
      confirmationCode,
    }
    
    set((state) => ({ 
      appointments: [...state.appointments, newAppointment],
      currentBookingStep: 1,
      selectedBarbershop: null,
      selectedService: null,
      selectedBarberForBooking: null,
      selectedTime: null,
      bookingNotes: '',
    }))
    
    return confirmationCode
  },
  
  // Modal actions
  openAppointmentModal: (appointment) => set({ isAppointmentModalOpen: true, editingAppointment: appointment || null }),
  closeAppointmentModal: () => set({ isAppointmentModalOpen: false, editingAppointment: null }),
  openClientModal: (client) => set({ isClientModalOpen: true, editingClient: client || null }),
  closeClientModal: () => set({ isClientModalOpen: false, editingClient: null }),
  openProductModal: (product) => set({ isProductModalOpen: true, editingProduct: product || null }),
  closeProductModal: () => set({ isProductModalOpen: false, editingProduct: null }),
  openServiceModal: (service) => set({ isServiceModalOpen: true, editingService: service || null }),
  closeServiceModal: () => set({ isServiceModalOpen: false, editingService: null }),
  openSaleModal: () => set({ isSaleModalOpen: true }),
  closeSaleModal: () => set({ isSaleModalOpen: false }),
  
  // CRUD - Appointments
  addAppointment: (appointment) => {
    const newAppointment = {
      ...appointment,
      id: `apt${Date.now()}`,
      confirmationCode: `BK${String(Date.now()).slice(-6)}`,
    }
    set((state) => ({ appointments: [...state.appointments, newAppointment] }))
  },
  
  updateAppointment: (id, data) => {
    set((state) => ({
      appointments: state.appointments.map((a) => (a.id === id ? { ...a, ...data } : a)),
    }))
  },
  
  deleteAppointment: (id) => {
    set((state) => ({
      appointments: state.appointments.filter((a) => a.id !== id),
    }))
  },
  
  cancelAppointment: (id) => {
    set((state) => ({
      appointments: state.appointments.map((a) => 
        a.id === id ? { ...a, status: 'CANCELLED' as AppointmentStatus } : a
      ),
    }))
  },
  
  // CRUD - Clients
  addClient: (client) => {
    const newClient = {
      ...client,
      id: `c${Date.now()}`,
      createdAt: new Date().toISOString(),
    }
    set((state) => ({ clients: [...state.clients, newClient] }))
  },
  
  updateClient: (id, data) => {
    set((state) => ({
      clients: state.clients.map((c) => (c.id === id ? { ...c, ...data } : c)),
    }))
  },
  
  deleteClient: (id) => {
    set((state) => ({
      clients: state.clients.filter((c) => c.id !== id),
    }))
  },
  
  // CRUD - Products
  addProduct: (product) => {
    const newProduct = {
      ...product,
      id: `p${Date.now()}`,
    }
    set((state) => ({ products: [...state.products, newProduct] }))
  },
  
  updateProduct: (id, data) => {
    set((state) => ({
      products: state.products.map((p) => (p.id === id ? { ...p, ...data } : p)),
    }))
  },
  
  deleteProduct: (id) => {
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
    }))
  },
  
  // CRUD - Services
  addService: (service) => {
    const newService = {
      ...service,
      id: `s${Date.now()}`,
    }
    set((state) => ({ services: [...state.services, newService] }))
  },
  
  updateService: (id, data) => {
    set((state) => ({
      services: state.services.map((s) => (s.id === id ? { ...s, ...data } : s)),
    }))
  },
  
  deleteService: (id) => {
    set((state) => ({
      services: state.services.filter((s) => s.id !== id),
    }))
  },
  
  // Barber CRUD
  isBarberModalOpen: false,
  editingBarber: null,
  
  openBarberModal: (barber) => set({ isBarberModalOpen: true, editingBarber: barber || null }),
  closeBarberModal: () => set({ isBarberModalOpen: false, editingBarber: null }),
  
  addBarber: (barber) => {
    const newBarber = {
      ...barber,
      id: `b${Date.now()}`,
    }
    set((state) => ({ barbers: [...state.barbers, newBarber] }))
  },
  
  updateBarber: (id, data) => {
    set((state) => ({
      barbers: state.barbers.map((b) => (b.id === id ? { ...b, ...data } : b)),
    }))
  },
  
  deleteBarber: (id) => {
    set((state) => ({
      barbers: state.barbers.filter((b) => b.id !== id),
      employees: state.employees.filter((e) => e.userId !== id),
    }))
  },
  
  toggleBarberActive: (id) => {
    set((state) => ({
      barbers: state.barbers.map((b) => 
        b.id === id ? { ...b, isActive: !b.isActive } : b
      ),
      employees: state.employees.map((e) => 
        e.userId === id ? { ...e, isActive: !e.isActive } : e
      ),
    }))
  },
  
  // Promotion CRUD
  openPromotionModal: (promotion) => set({ isPromotionModalOpen: true, editingPromotion: promotion || null }),
  closePromotionModal: () => set({ isPromotionModalOpen: false, editingPromotion: null }),
  
  addPromotion: (promotion) => {
    const newPromotion = {
      ...promotion,
      id: `promo${Date.now()}`,
    }
    set((state) => ({ promotions: [...state.promotions, newPromotion] }))
  },
  
  updatePromotion: (id, data) => {
    set((state) => ({
      promotions: state.promotions.map((p) => (p.id === id ? { ...p, ...data } : p)),
    }))
  },
  
  deletePromotion: (id) => {
    set((state) => ({
      promotions: state.promotions.filter((p) => p.id !== id),
    }))
  },
  
  togglePromotionActive: (id) => {
    set((state) => ({
      promotions: state.promotions.map((p) => 
        p.id === id ? { ...p, isActive: !p.isActive, status: p.isActive ? 'PAUSED' : 'ACTIVE' } : p
      ),
    }))
  },
  
  // Promotion Code Functions
  setPromotionCode: (code) => set({ promotionCode: code }),
  
  applyPromotion: (code) => {
    const { promotions, selectedService } = get()
    const promotion = promotions.find(
      (p) => p.code?.toUpperCase() === code.toUpperCase() && p.isActive && p.status === 'ACTIVE'
    )
    
    if (promotion && selectedService) {
      const discount = Math.round(selectedService.price * (promotion.discountPercent / 100))
      set({ appliedPromotion: promotion, discountAmount: discount })
      return true
    }
    return false
  },
  
  removePromotion: () => set({ appliedPromotion: null, discountAmount: 0, promotionCode: '' }),
  
  getAvailablePromotion: () => {
    const { promotions, currentUser } = get()
    
    // Buscar promoción de primera reserva
    const firstBookingPromo = promotions.find(
      (p) => p.type === 'FIRST_BOOKING' && p.isActive && p.status === 'ACTIVE'
    )
    
    // Si es primera reserva del usuario, aplicar promoción
    if (firstBookingPromo && currentUser?.isFirstBooking !== false) {
      return firstBookingPromo
    }
    
    return null
  },
}))
