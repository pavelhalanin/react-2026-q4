interface getCharactersHrefParams {
  page?: number;
  details?: number;
  search?: string;
}

export const getCharactersHref = (params: getCharactersHrefParams): string => {
  let p: number = params.page || 1;
  if (p < 1) {
    p = 1;
  }

  let url: string = `/characters/${p}`;

  if (params.details) {
    url += `/${params.details}`;
  }

  if (params.search) {
    url += `?search=${params.search}`;
  }

  return url;
};
