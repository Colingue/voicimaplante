'use server';

import { OfferFormSchema, OfferFormState } from '@/utils/definition';
import { createClient } from '@/utils/supabase/server';
import { title } from 'process';

export async function postOffer(
  initialState: OfferFormState,
  formData: FormData,
) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const validatedFields = OfferFormSchema.safeParse({
    title: formData.get('title'),
    plantId: formData.get('plantId'),
    description: formData.get('description'),
    offerType: formData.get('offerType'),
    transactionType: formData.get('transactionType'),
    price: formData.get('price'),
    deliveryMethod: formData.getAll('deliveryMethod'),
  });

  if (!validatedFields.success) {
    return {
      title: formData.get('title') as string,
      plantId: formData.get('plantId') as string,
      description: formData.get('description') as string,
      offerType: formData.get('offerType') as string,
      transactionType: formData.get('transactionType') as string,
      price: formData.get('price') as string,
      deliveryMethod: formData.getAll('deliveryMethod') as string[],
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const offerData: {
    title: string;
    plant_id: string;
    description?: string;
    offer_type: string;
    transaction_type: string;
    price?: number;
    delivery_method: string[];
    profile_id?: string;
  } = {
    title: validatedFields.data.title,
    plant_id: validatedFields.data.plantId,
    description: validatedFields.data.description,
    offer_type: validatedFields.data.offerType,
    transaction_type: validatedFields.data.transactionType,
    delivery_method: validatedFields.data.deliveryMethod,
    profile_id: user?.id,
  };

  if (
    validatedFields.data.transactionType === 'sale' &&
    validatedFields.data.price
  ) {
    offerData.price = parseFloat(validatedFields.data.price);
  }

  await supabase.from('offers').insert(offerData);

  return {
    message: 'Votre annonce a bien été créée.',
  };
}
