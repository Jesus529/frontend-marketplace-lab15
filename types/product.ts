export interface Category { id: number; nombre: string }
export interface Product { id: number; nombre: string; precio: number | string; descripcion?: string; CategoryId: number; ImageUrl?: string; Category?: Category; createdAt?: string; updatedAt?: string }
export interface ApiResponse<T> { success: boolean; message: string; data: T }
export interface User { id: number; nombre: string; email: string; role: 'CUSTOMER' | 'ADMIN' }
