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
  });

  if (!validatedFields.success) {
    return {
      title: formData.get('title') as string,
      plantId: formData.get('plantId') as string,
      description: formData.get('description') as string,
      offerType: formData.get('offerType') as string,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  await supabase.from('offers').insert({
    title: validatedFields.data.title,
    plant_id: validatedFields.data.plantId,
    description: validatedFields.data.description,
    offer_type: validatedFields.data.offerType,
    profile_id: user?.id,
  });

  return {
    message: 'Votre annonce a bien été créée.',
  };
}
