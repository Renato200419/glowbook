export interface Service {
  id: number;
  name: string;
  description: string;
  price: number;
  duration: number;
}

export type NewService = Omit<Service, 'id'>;

export interface Booking {
  id: number;
  client_name: string;
  client_email: string;
  service_id: number;
  booking_date: string;
  booking_time: string;
  status: string;
  service_name: string;
  service_price: number;
  service_duration: number;
}

export type NewBooking = Pick<
  Booking,
  'client_name' | 'client_email' | 'service_id' | 'booking_date' | 'booking_time'
>;
