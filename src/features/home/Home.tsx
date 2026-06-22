import { useQuery, type QueryFunctionContext } from "@tanstack/react-query";

import { Separator } from "@/components/ui/separator";
import { handleError } from "@/lib/utils";
import { GetDocumentResponseSchema, type DocumentResponse } from "@/schemas";

type PageParams = {
  page: number;
  pageSize: number;
};

type QueryKey = ["documents", PageParams];

async function getDocuments({
  queryKey,
}: QueryFunctionContext<QueryKey>): Promise<DocumentResponse> {
  try {
    const [, { page, pageSize }] = queryKey;
    const result = await fetch(`/api/dashboard?page=${page}&pageSize=${pageSize}`);
    const response = await result.json();
    return GetDocumentResponseSchema.parse(response);
  } catch (error) {
    console.error(error);
    throw error;
  }
}

function useGetDocuments({ page = 1, pageSize = 50 }: PageParams = { page: 1, pageSize: 50 }) {
  return useQuery<DocumentResponse, Error, DocumentResponse, QueryKey>({
    queryKey: ["documents", { page, pageSize }],
    queryFn: getDocuments,
  });
}

function Home() {
  const { isFetching, data: documentsData, error, isError } = useGetDocuments();
  if (isFetching) {
    return <div>Loading...</div>;
  }
  if (isError || !documentsData) {
    handleError(error?.message ?? "Some error occured");
    return <div>Error</div>;
  }
  const {
    results,
    pageInfo: { totalCount, totalPages },
  } = documentsData;
  return (
    <div className="flex flex-col gap-2">
      <h1>Number of documents {totalCount}</h1>
      <ul>
        {results.map((doc) => (
          <li key={doc.id}>{doc.source}</li>
        ))}
      </ul>
      <Separator />
      <div>Total pages: {totalPages}</div>
    </div>
  );
}

export default Home;
