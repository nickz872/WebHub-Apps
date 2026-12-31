// Types for the tables in supabase/migrations/ (0002 is the catalogue, 0001 the later plan).
// Written by hand for now. Once a Supabase project is connected, these can be
// generated with `npx supabase gen types typescript` and replace this file.

type Timestamp = string;

export type ReleaseStatusRow = "available" | "beta" | "in_development";
// draft: still being edited. published: on the website. previous: the copy before the last publish.
export type VersionState = "draft" | "published" | "previous";

export type Database = {
  public: {
    Tables: {
      webhub_apps: {
        Row: { id: string; slug: string; sort_order: number; created_at: Timestamp };
        Insert: { slug: string; sort_order?: number };
        Update: { slug?: string; sort_order?: number };
        Relationships: [];
      };
      webhub_app_versions: {
        Row: {
          id: string;
          app_id: string;
          state: VersionState;
          name: string;
          summary: string;
          description: string | null;
          audience: string | null;
          status: ReleaseStatusRow;
          status_label: string | null;
          destination: string;
          preview_url: string | null;
          preview_alt: string | null;
          privacy_note: string | null;
          support_url: string | null;
          offer_terms: string | null;
          announcement: string | null;
          announced_on: string | null;
          accent: "cyan" | "violet" | "magenta";
          updated_at: Timestamp;
          published_at: Timestamp | null;
        };
        Insert: Omit<
          Database["public"]["Tables"]["webhub_app_versions"]["Row"],
          "id" | "updated_at" | "published_at"
        >;
        Update: Partial<Database["public"]["Tables"]["webhub_app_versions"]["Insert"]>;
        Relationships: [
          {
            foreignKeyName: "webhub_app_versions_app_id_fkey";
            columns: ["app_id"];
            isOneToOne: false;
            referencedRelation: "webhub_apps";
            referencedColumns: ["id"];
          },
        ];
      };
      beta_requests: {
        Row: {
          id: string;
          reference: string;
          product_slug: string;
          name: string;
          email: string;
          website: string | null;
          message: string | null;
          state: "pending" | "approved" | "declined";
          created_at: Timestamp;
        };
        Insert: { product_slug: string; name: string; email: string; website?: string | null; message?: string | null };
        Update: { state?: "pending" | "approved" | "declined" };
        Relationships: [];
      };
      project_enquiries: {
        Row: {
          id: string;
          reference: string;
          problem: string;
          audience: string;
          name: string;
          email: string;
          marketing_consent: boolean;
          state: "new" | "replied" | "closed";
          created_at: Timestamp;
        };
        Insert: { problem: string; audience: string; name: string; email: string; marketing_consent?: boolean };
        Update: { state?: "new" | "replied" | "closed" };
        Relationships: [];
      };
      profiles: {
        Row: { id: string; display_name: string | null; created_at: Timestamp };
        Insert: { id: string; display_name?: string | null };
        Update: { display_name?: string | null };
        Relationships: [];
      };
      saved_products: {
        Row: { user_id: string; app_id: string; created_at: Timestamp };
        Insert: { user_id: string; app_id: string };
        Update: never;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
