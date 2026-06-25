export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          full_name: string
          role: 'student' | 'parent' | 'teacher' | 'director' | 'auxiliary'
          dashboard_layout: Json
          created_at: string
        }
        Insert: {
          id: string
          full_name: string
          role: 'student' | 'parent' | 'teacher' | 'director' | 'auxiliary'
          dashboard_layout?: Json
          created_at?: string
        }
        Update: {
          id?: string
          full_name?: string
          role?: 'student' | 'parent' | 'teacher' | 'director' | 'auxiliary'
          dashboard_layout?: Json
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_id_fkey"
            columns: ["id"]
            isOneToOne: true
            referencedRelation: "users"
            referencedSchema: "auth"
          }
        ]
      }
      student_parents: {
        Row: {
          parent_id: string
          student_id: string
        }
        Insert: {
          parent_id: string
          student_id: string
        }
        Update: {
          parent_id?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_parents_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedSchema: "public"
          },
          {
            foreignKeyName: "student_parents_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedSchema: "public"
          }
        ]
      }
      courses: {
        Row: {
          id: string
          name: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          created_at?: string
        }
        Relationships: []
      }
      subjects: {
        Row: {
          id: string
          course_id: string | null
          name: string
          created_at: string
        }
        Insert: {
          id?: string
          course_id?: string | null
          name: string
          created_at?: string
        }
        Update: {
          id?: string
          course_id?: string | null
          name?: string
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "subjects_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedSchema: "public"
          }
        ]
      }
      staff_assignments: {
        Row: {
          id: string
          staff_id: string
          course_id: string
          subject_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          staff_id: string
          course_id: string
          subject_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          staff_id?: string
          course_id?: string
          subject_id?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "staff_assignments_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedSchema: "public"
          },
          {
            foreignKeyName: "staff_assignments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedSchema: "public"
          },
          {
            foreignKeyName: "staff_assignments_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedSchema: "public"
          }
        ]
      }
      channels: {
        Row: {
          id: string
          name: string | null
          type: 'public' | 'private' | 'direct'
          subject_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name?: string | null
          type?: 'public' | 'private' | 'direct'
          subject_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string | null
          type?: 'public' | 'private' | 'direct'
          subject_id?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "channels_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedSchema: "public"
          }
        ]
      }
      channel_members: {
        Row: {
          channel_id: string
          user_id: string
        }
        Insert: {
          channel_id: string
          user_id: string
        }
        Update: {
          channel_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "channel_members_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "channels"
            referencedSchema: "public"
          },
          {
            foreignKeyName: "channel_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedSchema: "public"
          }
        ]
      }
      messages: {
        Row: {
          id: string
          channel_id: string
          sender_id: string | null
          content: string
          created_at: string
        }
        Insert: {
          id?: string
          channel_id: string
          sender_id?: string | null
          content: string
          created_at?: string
        }
        Update: {
          id?: string
          channel_id?: string
          sender_id?: string | null
          content?: string
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "channels"
            referencedSchema: "public"
          },
          {
            foreignKeyName: "messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedSchema: "public"
          }
        ]
      }
      academic_content: {
        Row: {
          id: string
          subject_id: string
          author_id: string | null
          title: string
          file_url: string | null
          type: 'pdf' | 'video' | 'link'
          created_at: string
        }
        Insert: {
          id?: string
          subject_id: string
          author_id?: string | null
          title: string
          file_url?: string | null
          type?: 'pdf' | 'video' | 'link'
          created_at?: string
        }
        Update: {
          id?: string
          subject_id?: string
          author_id?: string | null
          title?: string
          file_url?: string | null
          type?: 'pdf' | 'video' | 'link'
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "academic_content_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedSchema: "public"
          },
          {
            foreignKeyName: "academic_content_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedSchema: "public"
          }
        ]
      }
      assignments: {
        Row: {
          id: string
          subject_id: string
          title: string
          description: string | null
          due_date: string | null
          created_at: string
        }
        Insert: {
          id?: string
          subject_id: string
          title: string
          description?: string | null
          due_date?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          subject_id?: string
          title?: string
          description?: string | null
          due_date?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignments_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedSchema: "public"
          }
        ]
      }
      submissions: {
        Row: {
          id: string
          assignment_id: string
          student_id: string
          file_url: string | null
          content: string | null
          graded: boolean
          created_at: string
        }
        Insert: {
          id?: string
          assignment_id: string
          student_id: string
          file_url?: string | null
          content?: string | null
          graded?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          assignment_id?: string
          student_id?: string
          file_url?: string | null
          content?: string | null
          graded?: boolean
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "submissions_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedSchema: "public"
          },
          {
            foreignKeyName: "submissions_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedSchema: "public"
          }
        ]
      }
      grades: {
        Row: {
          id: string
          student_id: string
          subject_id: string
          assignment_id: string | null
          score: number | null
          description: string | null
          evaluation_date: string
          created_at: string
        }
        Insert: {
          id?: string
          student_id: string
          subject_id: string
          assignment_id?: string | null
          score?: number | null
          description?: string | null
          evaluation_date: string
          created_at?: string
        }
        Update: {
          id?: string
          student_id?: string
          subject_id?: string
          assignment_id?: string | null
          score?: number | null
          description?: string | null
          evaluation_date?: string
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "grades_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedSchema: "public"
          },
          {
            foreignKeyName: "grades_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedSchema: "public"
          },
          {
            foreignKeyName: "grades_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedSchema: "public"
          }
        ]
      }
      attendance: {
        Row: {
          id: string
          student_id: string
          course_id: string
          date: string
          status: 'present' | 'absent' | 'late'
          created_at: string
        }
        Insert: {
          id?: string
          student_id: string
          course_id: string
          date: string
          status: 'present' | 'absent' | 'late'
          created_at?: string
        }
        Update: {
          id?: string
          student_id?: string
          course_id?: string
          date?: string
          status?: 'present' | 'absent' | 'late'
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedSchema: "public"
          },
          {
            foreignKeyName: "attendance_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedSchema: "public"
          }
        ]
      }
      observations: {
        Row: {
          id: string
          student_id: string
          author_id: string | null
          content: string
          requires_signature: boolean
          is_signed: boolean
          created_at: string
        }
        Insert: {
          id?: string
          student_id: string
          author_id?: string | null
          content: string
          requires_signature?: boolean
          is_signed?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          student_id?: string
          author_id?: string | null
          content?: string
          requires_signature?: boolean
          is_signed?: boolean
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "observations_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedSchema: "public"
          },
          {
            foreignKeyName: "observations_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedSchema: "public"
          }
        ]
      }
      events: {
        Row: {
          id: string
          course_id: string | null
          author_id: string | null
          title: string
          description: string | null
          event_date: string
          type: 'exam' | 'task' | 'school_act' | 'administrative'
          created_at: string
        }
        Insert: {
          id?: string
          course_id?: string | null
          author_id?: string | null
          title: string
          description?: string | null
          event_date: string
          type?: 'exam' | 'task' | 'school_act' | 'administrative'
          created_at?: string
        }
        Update: {
          id?: string
          course_id?: string | null
          author_id?: string | null
          title?: string
          description?: string | null
          event_date?: string
          type?: 'exam' | 'task' | 'school_act' | 'administrative'
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "events_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedSchema: "public"
          },
          {
            foreignKeyName: "events_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedSchema: "public"
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      user_role: 'student' | 'parent' | 'teacher' | 'director' | 'auxiliary'
      channel_type: 'public' | 'private' | 'direct'
      content_type: 'pdf' | 'video' | 'link'
      event_type: 'exam' | 'task' | 'school_act' | 'administrative'
      attendance_status: 'present' | 'absent' | 'late'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
