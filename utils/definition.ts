import * as z from 'zod';

export const SignupFormSchema = z
  .object({
    email: z.email({ error: 'Please enter a valid email.' }).trim(),
    password: z
      .string()
      .min(8, { error: 'Be at least 8 characters long' })
      .regex(/[a-zA-Z]/, { error: 'Contain at least one letter.' })
      .regex(/[0-9]/, { error: 'Contain at least one number.' })
      .regex(/[^a-zA-Z0-9]/, {
        error: 'Contain at least one special character.',
      })
      .trim(),
    name: z.string().min(1, { error: 'Name is required.' }).trim(),
    confirmPassword: z
      .string()
      .min(1, { error: 'Please confirm your password.' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

export type SignupFormState =
  | {
      email?: string;
      name?: string;
      password?: string;
      confirmPassword?: string;
      errors?: {
        email?: string[];
        password?: string[];
        city?: string[];
      };
      message?: string;
    }
  | undefined;

export const LoginFormSchema = z.object({
  email: z.email({ error: 'Please enter a valid email.' }).trim(),
  password: z.string().min(1, { error: 'Password is required.' }).trim(),
});

export type LoginFormState =
  | {
      email?: string;
      password?: string;
      errors?: {
        email?: string[];
        password?: string[];
      };
      message?: string;
    }
  | undefined;

export type OfferFormState =
  | {
      plantId?: string;
      title?: string;
      description?: string;
      offerType?: string;
      transactionType?: string;
      price?: string;
      deliveryMethod?: string[];
      errors?: {
        plantId?: string[];
        description?: string[];
        offerType?: string[];
        transactionType?: string[];
        price?: string[];
        deliveryMethod?: string[];
      };
      message?: string;
    }
  | undefined;

export const OfferFormSchema = z
  .object({
    title: z.string().min(1, { error: 'Title is required.' }).trim(),
    plantId: z.string().min(1, { error: 'Please select a plant.' }).trim(),
    description: z.string().trim().optional(),
    offerType: z.enum(['whole_plant', 'cutting', 'seeds'], {
      error: () => ({ message: 'Please select an offer type.' }),
    }),
    transactionType: z.enum(['sale', 'gift', 'exchange'], {
      error: () => ({ message: 'Please select a transaction type.' }),
    }),
    price: z
      .string()
      .nullable()
      .optional()
      .transform((val) => (!val || val === '' ? undefined : val)),
    deliveryMethod: z.array(z.enum(['hand_delivery', 'shipping'])).min(1, {
      message: 'Please select at least one delivery method.',
    }),
  })
  .refine(
    (data) => {
      if (data.transactionType === 'sale') {
        return (
          data.price &&
          data.price.length > 0 &&
          !isNaN(Number(data.price)) &&
          Number(data.price) > 0
        );
      }
      return true;
    },
    {
      message: 'Price is required and must be greater than 0 for sales.',
      path: ['price'],
    },
  );

export interface Timestamps {
  created_at: string;
  updated_at: string;
}

export interface Plant extends Timestamps {
  id: string;
  name: string;
  slug: string;
  photo_url?: string;
}

export interface Offer extends Timestamps {
  id: string;
  profile_id: string;
  plant_id: string;
  title: string;
  description?: string;
  offer_type: 'whole_plant' | 'cutting' | 'seeds';
  transaction_type: 'sale' | 'gift' | 'exchange';
  price?: number;
  delivery_method: ('hand_delivery' | 'shipping')[];
  profiles?: {
    username: string;
  };
  plants?: {
    name: string;
  };
}

export interface Profile {
  id: string;
  user_id: string;
  name: string;
}
