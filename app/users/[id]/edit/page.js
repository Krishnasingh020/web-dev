import { redirect } from 'next/navigation';

export default function EditPage({ params }) {
  redirect(`/users/${params.id}`);
}