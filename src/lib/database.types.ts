export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type UserRole = 'admin' | 'coordinator' | 'checkin_staff' | 'guest';
export type EventType = 'gala_dinner' | 'march';
export type EventStatus = 'draft' | 'published' | 'ongoing' | 'completed';
export type TierName = 'platinum' | 'gold' | 'silver';
export type RsvpStatus = 'pending' | 'confirmed' | 'declined' | 'cancelled';
export type MarchRole = 'civil_society' | 'faith_based' | 'student_group' | 'amabutho' | 'corporate' | 'individual';
export type TransportOption = 'provided' | 'own';
export type CommunicationType = 'email' | 'whatsapp' | 'sms';
export type CommunicationStatus = 'pending' | 'sent' | 'failed' | 'bounced';

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string;
          email: string;
          phone: string | null;
          organization: string | null;
          role: UserRole;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name: string;
          email: string;
          phone?: string | null;
          organization?: string | null;
          role?: UserRole;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string;
          email?: string;
          phone?: string | null;
          organization?: string | null;
          role?: UserRole;
          created_at?: string;
          updated_at?: string;
        };
      };
      events: {
        Row: {
          id: string;
          name: string;
          event_type: EventType;
          event_date: string;
          location: string;
          max_capacity: number;
          description: string | null;
          status: EventStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          event_type: EventType;
          event_date: string;
          location: string;
          max_capacity: number;
          description?: string | null;
          status?: EventStatus;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          event_type?: EventType;
          event_date?: string;
          location?: string;
          max_capacity?: number;
          description?: string | null;
          status?: EventStatus;
          created_at?: string;
          updated_at?: string;
        };
      };
      tiers: {
        Row: {
          id: string;
          name: TierName;
          display_name: string;
          table_start: number;
          table_end: number;
          total_tables: number;
          seats_per_table: number;
          color_scheme: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: TierName;
          display_name: string;
          table_start: number;
          table_end: number;
          total_tables: number;
          seats_per_table?: number;
          color_scheme: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: TierName;
          display_name?: string;
          table_start?: number;
          table_end?: number;
          total_tables?: number;
          seats_per_table?: number;
          color_scheme?: string;
          created_at?: string;
        };
      };
      tables: {
        Row: {
          id: string;
          event_id: string;
          tier_id: string;
          table_number: number;
          capacity: number;
          assigned_count: number;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          event_id: string;
          tier_id: string;
          table_number: number;
          capacity?: number;
          assigned_count?: number;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          event_id?: string;
          tier_id?: string;
          table_number?: number;
          capacity?: number;
          assigned_count?: number;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      rsvps: {
        Row: {
          id: string;
          guest_name: string;
          guest_email: string;
          guest_phone: string | null;
          organization: string | null;
          attending_gala: boolean;
          attending_march: boolean;
          gala_tier: TierName | null;
          march_role: MarchRole | null;
          delegation_size: number;
          transport_option: TransportOption | null;
          dietary_requirements: string | null;
          status: RsvpStatus;
          qr_code: string;
          confirmation_sent_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          guest_name: string;
          guest_email: string;
          guest_phone?: string | null;
          organization?: string | null;
          attending_gala?: boolean;
          attending_march?: boolean;
          gala_tier?: TierName | null;
          march_role?: MarchRole | null;
          delegation_size?: number;
          transport_option?: TransportOption | null;
          dietary_requirements?: string | null;
          status?: RsvpStatus;
          qr_code: string;
          confirmation_sent_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          guest_name?: string;
          guest_email?: string;
          guest_phone?: string | null;
          organization?: string | null;
          attending_gala?: boolean;
          attending_march?: boolean;
          gala_tier?: TierName | null;
          march_role?: MarchRole | null;
          delegation_size?: number;
          transport_option?: TransportOption | null;
          dietary_requirements?: string | null;
          status?: RsvpStatus;
          qr_code?: string;
          confirmation_sent_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      table_assignments: {
        Row: {
          id: string;
          rsvp_id: string;
          table_id: string;
          seat_number: number | null;
          assigned_at: string;
          assigned_by: string | null;
        };
        Insert: {
          id?: string;
          rsvp_id: string;
          table_id: string;
          seat_number?: number | null;
          assigned_at?: string;
          assigned_by?: string | null;
        };
        Update: {
          id?: string;
          rsvp_id?: string;
          table_id?: string;
          seat_number?: number | null;
          assigned_at?: string;
          assigned_by?: string | null;
        };
      };
      check_ins: {
        Row: {
          id: string;
          rsvp_id: string;
          event_id: string;
          checked_in_at: string;
          checked_in_by: string | null;
          location: string | null;
        };
        Insert: {
          id?: string;
          rsvp_id: string;
          event_id: string;
          checked_in_at?: string;
          checked_in_by?: string | null;
          location?: string | null;
        };
        Update: {
          id?: string;
          rsvp_id?: string;
          event_id?: string;
          checked_in_at?: string;
          checked_in_by?: string | null;
          location?: string | null;
        };
      };
      communications: {
        Row: {
          id: string;
          rsvp_id: string;
          type: CommunicationType;
          template_name: string;
          subject: string | null;
          content: string;
          sent_at: string | null;
          status: CommunicationStatus;
          created_at: string;
        };
        Insert: {
          id?: string;
          rsvp_id: string;
          type: CommunicationType;
          template_name: string;
          subject?: string | null;
          content: string;
          sent_at?: string | null;
          status?: CommunicationStatus;
          created_at?: string;
        };
        Update: {
          id?: string;
          rsvp_id?: string;
          type?: CommunicationType;
          template_name?: string;
          subject?: string | null;
          content?: string;
          sent_at?: string | null;
          status?: CommunicationStatus;
          created_at?: string;
        };
      };
      audit_logs: {
        Row: {
          id: string;
          user_id: string | null;
          action: string;
          table_name: string;
          record_id: string | null;
          old_values: Json | null;
          new_values: Json | null;
          ip_address: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          action: string;
          table_name: string;
          record_id?: string | null;
          old_values?: Json | null;
          new_values?: Json | null;
          ip_address?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          action?: string;
          table_name?: string;
          record_id?: string | null;
          old_values?: Json | null;
          new_values?: Json | null;
          ip_address?: string | null;
          created_at?: string;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      user_role: UserRole;
      event_type: EventType;
      event_status: EventStatus;
      tier_name: TierName;
      rsvp_status: RsvpStatus;
      march_role: MarchRole;
      transport_option: TransportOption;
      communication_type: CommunicationType;
      communication_status: CommunicationStatus;
    };
  };
}
