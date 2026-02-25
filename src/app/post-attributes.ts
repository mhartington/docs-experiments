export default interface PostAttributes {
  title: string;
  slug: string;
  description: string;
  coverImage: string;
}
export type DocsAttributes = {
  title: string;
  description?: string 
  imgage? : string
}