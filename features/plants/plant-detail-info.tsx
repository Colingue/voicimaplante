import Image from 'next/image';

export default function PlantDetailInfo({
  name,
  photoUrl,
}: {
  name: string;
  photoUrl: string;
}) {
  return (
    <div className="mx-auto w-fit">
      <Image
        src={photoUrl}
        alt={name}
        width={200}
        height={200}
        className="rounded-lg"
      />
      <h1 className="text-2xl text-center font-bold mt-4">{name}</h1>
    </div>
  );
}
