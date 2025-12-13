'use client';

import { useActionState, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { postOffer } from '@/app/actions/offers/postOffer';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function OfferForm({
  plants,
}: {
  plants: { id: number; name: string }[];
}) {
  const searchParams = useSearchParams();
  const prefillPlantId = searchParams.get('plantid') || '';
  const router = useRouter();

  const [state, action, pending] = useActionState(postOffer, undefined);
  const [transactionType, setTransactionType] = useState<string>(
    state?.transactionType || '',
  );
  const [deliveryMethods, setDeliveryMethods] = useState<string[]>(
    state?.deliveryMethod || [],
  );

  console.log('state', state);
  useEffect(() => {
    if (state?.message) {
      toast.success('Votre annonce a bien été créée !');
      router.push('/profile');
    }
  }, [state?.message]);

  return (
    <form action={action} className="space-y-4">
      <Field>
        <FieldLabel htmlFor="description" className="block text-sm font-medium">
          Titre de l'annonce
        </FieldLabel>
        <Input
          id="title"
          type="text"
          name="title"
          placeholder="Grande monstera variegata"
          required
          defaultValue={state?.title}
        />

        {state?.errors?.description && (
          <FieldError
            errors={state?.errors?.description.map((e) => ({
              message: e,
            }))}
          />
        )}
      </Field>

      <Field>
        <FieldLabel htmlFor="offerType">Type d'annonce</FieldLabel>
        <Select name="offerType" defaultValue={state?.offerType}>
          <SelectTrigger>
            <SelectValue placeholder="Sélectionnez le type d'offre" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="whole_plant">Plante entière</SelectItem>
            <SelectItem value="cutting">Bouture</SelectItem>
            <SelectItem value="seeds">Graines</SelectItem>
          </SelectContent>
        </Select>
        {state?.errors?.offerType && (
          <FieldError
            errors={state?.errors?.offerType.map((e) => ({
              message: e,
            }))}
          />
        )}
      </Field>

      <Field>
        <FieldLabel htmlFor="plantId">Plante</FieldLabel>
        <Select name="plantId" defaultValue={state?.plantId ?? prefillPlantId}>
          <SelectTrigger>
            <SelectValue placeholder="Sélectionnez une plante" />
          </SelectTrigger>
          <SelectContent>
            {plants.map((plant) => (
              <SelectItem key={plant.id} value={plant.id.toString()}>
                {plant.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {state?.errors?.plantId && (
          <FieldError
            errors={state?.errors?.plantId.map((e) => ({
              message: e,
            }))}
          />
        )}
      </Field>

      <Field>
        <FieldLabel htmlFor="transactionType">Type de transaction</FieldLabel>
        <Select
          name="transactionType"
          defaultValue={state?.transactionType}
          onValueChange={setTransactionType}
        >
          <SelectTrigger>
            <SelectValue placeholder="Sélectionnez le type de transaction" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sale">Vente</SelectItem>
            <SelectItem value="gift">Don</SelectItem>
            <SelectItem value="exchange">Échange</SelectItem>
          </SelectContent>
        </Select>
        {state?.errors?.transactionType && (
          <FieldError
            errors={state?.errors?.transactionType.map((e) => ({
              message: e,
            }))}
          />
        )}
      </Field>

      {transactionType === 'sale' && (
        <Field>
          <FieldLabel htmlFor="price">Prix (€)</FieldLabel>
          <Input
            id="price"
            type="number"
            name="price"
            placeholder="15"
            step="0.01"
            min="0"
            defaultValue={state?.price}
          />
          {state?.errors?.price && (
            <FieldError
              errors={state?.errors?.price.map((e) => ({
                message: e,
              }))}
            />
          )}
        </Field>
      )}

      <Field>
        <FieldLabel>Mode de remise</FieldLabel>
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="hand_delivery"
              name="deliveryMethod"
              value="hand_delivery"
              defaultChecked={state?.deliveryMethod?.includes('hand_delivery')}
              className="h-4 w-4 rounded border-gray-300"
            />
            <Label htmlFor="hand_delivery" className="font-normal">
              En main propre
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="shipping"
              name="deliveryMethod"
              value="shipping"
              defaultChecked={state?.deliveryMethod?.includes('shipping')}
              className="h-4 w-4 rounded border-gray-300"
            />
            <Label htmlFor="shipping" className="font-normal">
              Par envoi
            </Label>
          </div>
        </div>
        {state?.errors?.deliveryMethod && (
          <FieldError
            errors={state?.errors?.deliveryMethod.map((e) => ({
              message: e,
            }))}
          />
        )}
      </Field>

      <Field>
        <FieldLabel htmlFor="description" className="block text-sm font-medium">
          Description
        </FieldLabel>
        <Textarea
          name="description"
          placeholder="Ajoutez une description (facultatif)"
          defaultValue={state?.description}
        />
        {state?.errors?.description && (
          <FieldError
            errors={state?.errors?.description.map((e) => ({
              message: e,
            }))}
          />
        )}
      </Field>
      <Button type="submit" disabled={pending}>
        Déposer l'annonce
      </Button>
    </form>
  );
}
