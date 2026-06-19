export type SubmissionStatus =
  | "pending"
  | "reviewed"
  | "contacted"
  | "confirmed"
  | "cancelled"
  | "completed";

export type ContactServiceInterest =
  | "hair"
  | "skin"
  | "makeup"
  | "spa"
  | "bridal"
  | "other";

export type BridalEventType = "wedding" | "engagement" | "reception" | "other";

export type BridalPackageInterest =
  | "essential"
  | "signature"
  | "luxe"
  | "not_sure";

export type ContentStatus = "active" | "inactive";

export type ServiceCategory =
  | "hair"
  | "bridal"
  | "makeup"
  | "nails"
  | "skin"
  | "spa";

export type GalleryCategory =
  | "hair"
  | "bridal"
  | "makeup"
  | "nails"
  | "transformations";

export type StaffRole =
  | "senior_stylist"
  | "hair_stylist"
  | "makeup_artist"
  | "bridal_specialist"
  | "nail_technician"
  | "salon_manager";

export type AppRole = "admin" | "staff" | "customer";

export interface Database {
  public: {
    Tables: {
      appointments: {
        Row: {
          id: string;
          created_at: string;
          updated_at: string;
          status: SubmissionStatus;
          service_slug: string;
          service_name: string;
          service_category: string;
          service_price_inr: number;
          duration_minutes: number;
          preferred_date: string;
          preferred_time: string;
          customer_name: string;
          customer_phone: string;
          customer_email: string | null;
          notes: string | null;
          source: string;
          client_ip: string | null;
          user_agent: string | null;
        };
        Insert: {
          id?: string;
          created_at?: string;
          updated_at?: string;
          status?: SubmissionStatus;
          service_slug: string;
          service_name: string;
          service_category: string;
          service_price_inr: number;
          duration_minutes: number;
          preferred_date: string;
          preferred_time: string;
          customer_name: string;
          customer_phone: string;
          customer_email?: string | null;
          notes?: string | null;
          source?: string;
          client_ip?: string | null;
          user_agent?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["appointments"]["Insert"]>;
        Relationships: [];
      };
      contact_submissions: {
        Row: {
          id: string;
          created_at: string;
          status: SubmissionStatus;
          name: string;
          phone: string;
          email: string | null;
          service_interest: ContactServiceInterest;
          message: string | null;
          source: string;
          client_ip: string | null;
          user_agent: string | null;
        };
        Insert: {
          id?: string;
          created_at?: string;
          status?: SubmissionStatus;
          name: string;
          phone: string;
          email?: string | null;
          service_interest: ContactServiceInterest;
          message?: string | null;
          source?: string;
          client_ip?: string | null;
          user_agent?: string | null;
        };
        Update: Partial<
          Database["public"]["Tables"]["contact_submissions"]["Insert"]
        >;
        Relationships: [];
      };
      bridal_inquiries: {
        Row: {
          id: string;
          created_at: string;
          status: SubmissionStatus;
          name: string;
          phone: string;
          email: string | null;
          wedding_date: string;
          package_interest: BridalPackageInterest;
          event_type: BridalEventType;
          message: string | null;
          source: string;
          client_ip: string | null;
          user_agent: string | null;
        };
        Insert: {
          id?: string;
          created_at?: string;
          status?: SubmissionStatus;
          name: string;
          phone: string;
          email?: string | null;
          wedding_date: string;
          package_interest: BridalPackageInterest;
          event_type?: BridalEventType;
          message?: string | null;
          source?: string;
          client_ip?: string | null;
          user_agent?: string | null;
        };
        Update: Partial<
          Database["public"]["Tables"]["bridal_inquiries"]["Insert"]
        >;
        Relationships: [];
      };
      service_inquiries: {
        Row: {
          id: string;
          created_at: string;
          status: SubmissionStatus;
          service_slug: string;
          service_name: string;
          service_category: string;
          name: string;
          phone: string;
          email: string | null;
          preferred_date: string | null;
          message: string;
          source: string;
          client_ip: string | null;
          user_agent: string | null;
        };
        Insert: {
          id?: string;
          created_at?: string;
          status?: SubmissionStatus;
          service_slug: string;
          service_name: string;
          service_category: string;
          name: string;
          phone: string;
          email?: string | null;
          preferred_date?: string | null;
          message: string;
          source?: string;
          client_ip?: string | null;
          user_agent?: string | null;
        };
        Update: Partial<
          Database["public"]["Tables"]["service_inquiries"]["Insert"]
        >;
        Relationships: [];
      };
      service_categories: {
        Row: {
          slug: ServiceCategory;
          name: string;
          description: string;
          short_description: string;
          image_url: string;
          gallery_category: GalleryCategory | null;
          sort_order: number;
          is_active: boolean;
        };
        Insert: {
          slug: ServiceCategory;
          name: string;
          description: string;
          short_description: string;
          image_url: string;
          gallery_category?: GalleryCategory | null;
          sort_order?: number;
          is_active?: boolean;
        };
        Update: Partial<
          Database["public"]["Tables"]["service_categories"]["Insert"]
        >;
        Relationships: [];
      };
      services: {
        Row: {
          id: string;
          category: ServiceCategory;
          slug: string;
          name: string;
          short_description: string;
          description: string;
          price_inr: number;
          duration_minutes: number;
          image_url: string;
          benefits: string[];
          is_featured: boolean;
          status: ContentStatus;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          category: ServiceCategory;
          slug: string;
          name: string;
          short_description: string;
          description: string;
          price_inr: number;
          duration_minutes: number;
          image_url: string;
          benefits?: string[];
          is_featured?: boolean;
          status?: ContentStatus;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["services"]["Insert"]>;
        Relationships: [];
      };
      gallery_images: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          category: GalleryCategory;
          image_url: string;
          storage_path: string | null;
          is_featured: boolean;
          sort_order: number;
          status: ContentStatus;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description?: string | null;
          category: GalleryCategory;
          image_url: string;
          storage_path?: string | null;
          is_featured?: boolean;
          sort_order?: number;
          status?: ContentStatus;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["gallery_images"]["Insert"]>;
        Relationships: [];
      };
      staff_members: {
        Row: {
          id: string;
          full_name: string;
          slug: string;
          photo_url: string;
          storage_path: string | null;
          role: StaffRole;
          experience_years: number;
          bio: string;
          specializations: string[];
          instagram_url: string | null;
          is_featured: boolean;
          status: ContentStatus;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          full_name: string;
          slug: string;
          photo_url: string;
          storage_path?: string | null;
          role: StaffRole;
          experience_years: number;
          bio?: string;
          specializations?: string[];
          instagram_url?: string | null;
          is_featured?: boolean;
          status?: ContentStatus;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["staff_members"]["Insert"]>;
        Relationships: [];
      };
      business_settings: {
        Row: {
          id: string;
          salon_name: string;
          tagline: string;
          phone: string;
          email: string;
          address_street: string;
          address_city: string;
          address_state: string;
          address_pin: string;
          address_country: string;
          google_maps_url: string | null;
          hours: Record<string, unknown>;
          social_instagram: string | null;
          social_facebook: string | null;
          social_whatsapp: string | null;
          social_youtube: string | null;
          hero_title: string;
          hero_subtitle: string;
          hero_cta_text: string;
          contact_email: string;
          booking_email: string;
          whatsapp_number: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          salon_name: string;
          tagline: string;
          phone: string;
          email: string;
          address_street: string;
          address_city: string;
          address_state: string;
          address_pin: string;
          address_country?: string;
          google_maps_url?: string | null;
          hours?: Record<string, unknown>;
          social_instagram?: string | null;
          social_facebook?: string | null;
          social_whatsapp?: string | null;
          social_youtube?: string | null;
          hero_title: string;
          hero_subtitle: string;
          hero_cta_text: string;
          contact_email: string;
          booking_email: string;
          whatsapp_number: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["business_settings"]["Insert"]>;
        Relationships: [];
      };
      profiles: {
        Row: {
          id: string;
          role: AppRole;
          full_name: string;
          email: string | null;
          phone: string | null;
          staff_member_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          role?: AppRole;
          full_name?: string;
          email?: string | null;
          phone?: string | null;
          staff_member_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Insert"]>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      check_api_rate_limit: {
        Args: {
          p_identifier: string;
          p_max_requests?: number;
          p_window_seconds?: number;
        };
        Returns: boolean;
      };
    };
    Enums: {
      submission_status: SubmissionStatus;
      contact_service_interest: ContactServiceInterest;
      bridal_event_type: BridalEventType;
      bridal_package_interest: BridalPackageInterest;
      content_status: ContentStatus;
      service_category: ServiceCategory;
      gallery_category: GalleryCategory;
      staff_role: StaffRole;
      app_role: AppRole;
    };
    CompositeTypes: Record<string, never>;
  };
}
