export type Credential = {
  _id: string
  userId: string
  title: string
  username: string
  password: string  // ⚠️ exibiremos mascarado no UI
  folder?: string
}
