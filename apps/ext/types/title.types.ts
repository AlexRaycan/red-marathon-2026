import type { TitleListItemResponseType } from '@app/api'

export interface ISource {
  label: string
  color: string
  types: TitleListItemResponseType[]
  titleSelector?: string
  yearSelector?: string
}
