// Types for the tables in supabase/migrations/0001_foundation.sql.
// Written by hand for now. Once a Supabase project is connected, these can be
// generated with `npx supabase gen types typescript` and replace this file.

type Timestamp = string;

export type ReleaseStatusRow = "available" | "beta" | "in_development";
export type VersionState = "draft" | "published";

export type Database = {
  public: {
    Tables: {
      products: {
        Row: { id: string; slug: string; created_at: Timestamp };
        Insert: { slug: string };
        Update: { slug?: string };
        Relationships: [];
      };
      product_versions: {
        Row: {
          id: string;
          product_id: string;
          state: VersionState;
          name: string;
          summary: string;
          description: string | null;
          status: ReleaseStatusRow;
          destination: string;
          screenshot_url: string | null;
          offer_terms: string | null;
          published_at: Timestamp | null;
          created_at: Timestamp;
        };
        Insert: Omit<Database["public"]["Tables"]["product_versions"]["Row"], "id" | "created_at" | "published_at"> & {
          published_at?: Timestamp | null;
        };
        Update: Partial<Database["public"]["Tables"]["product_versions"]["Insert"]>;
        Relationships: [];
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
        Row: { user_id: string; product_id: string; created_at: Timestamp };
        Insert: { user_id: string; product_id: string };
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
