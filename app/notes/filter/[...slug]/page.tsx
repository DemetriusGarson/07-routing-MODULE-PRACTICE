import { fetchNotes } from '@/lib/api';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import NotesByTagClient from './Notes.client';

type Props = {
  params: Promise<{ slug: string[] }>;
};

const NotesByTag = async ({ params }: Props) => {
  const { slug } = await params;
  const tag = slug[0] === 'all' ? undefined : slug[0];
  const queryClient = new QueryClient();
  const currentPage = 1;
  const search = '';
  const response = await fetchNotes(currentPage, search, tag);

  console.log(response);
  await queryClient.prefetchQuery({
    queryKey: ['notes', currentPage, search, tag],
    queryFn: () => fetchNotes(currentPage, search, tag),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesByTagClient categoryTag={tag} />
    </HydrationBoundary>
  );

  //   return (
  //     <div>
  //       <h1>Notes List</h1>
  //       {response.notes.length > 0 && <NoteList notes={response.notes} />}
  //     </div>
  //   );
};

export default NotesByTag;
