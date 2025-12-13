import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Offer } from '@/utils/definition';
import { createClient } from '@/utils/supabase/server';
import Image from 'next/image';
import Link from 'next/link';

const offerTypeLabels = {
  whole_plant: 'Plante entière',
  cutting: 'Bouture',
  seeds: 'Graines',
};

const transactionTypeLabels = {
  sale: 'Vente',
  gift: 'Don',
  exchange: 'Échange',
};

const deliveryMethodLabels = {
  hand_delivery: 'En main propre',
  shipping: 'Par envoi',
};

export default async function OfferCard({ offer }: { offer: Offer }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const userInitials = user?.user_metadata.name
    .split(' ')
    .map((n: string) => n[0])
    .join('')
    .toUpperCase() as string;

  return (
    <>
      <div className="">
        <div className="relative w-full h-48">
          <Image
            src={'/img/monstera.png'}
            alt={offer.plants?.name || 'Plant Image'}
            fill={true}
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-2">
            <p className="font-semibold text-lg">{offer.plants?.name}</p>
            <Badge variant="secondary">
              {offerTypeLabels[offer.offer_type]}
            </Badge>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <Badge
              variant={
                offer.transaction_type === 'sale' ? 'default' : 'outline'
              }
            >
              {transactionTypeLabels[offer.transaction_type]}
            </Badge>
            {offer.transaction_type === 'sale' && offer.price && (
              <span className="font-semibold text-lg">{offer.price} €</span>
            )}
          </div>
          <div className="flex items-center gap-2 mb-2">
            {offer.delivery_method?.map((method) => (
              <Badge key={method} variant="outline">
                {deliveryMethodLabels[method]}
              </Badge>
            ))}
          </div>
          <p>{offer.description}</p>
          <div className="flex gap-2 items-center">
            <Avatar className="cursor-pointer">
              <AvatarFallback>{userInitials}</AvatarFallback>
            </Avatar>
            <Link href={'/'}>
              {offer.profiles?.username || 'Utilisateur inconnu'}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
