export type OrderEventType =
  | 'birthday'
  | 'childrens-parties'
  | 'new-year'
  | 'corporate'
  | 'maslenitsa'
  | 'graduation'
  | 'fairy-tale'
  | 'other'

type SearchParamsLike = {
  get(name: string): string | null
}

const validEventTypes = new Set<OrderEventType>([
  'birthday',
  'childrens-parties',
  'new-year',
  'corporate',
  'maslenitsa',
  'graduation',
  'fairy-tale',
  'other',
])

export function buildContactsOrderHref(opts: { serviceName?: string; eventType?: OrderEventType }) {
  const params = new URLSearchParams()

  if (opts.eventType) {
    params.set('eventType', opts.eventType)
  }

  if (opts.serviceName) {
    params.set('service', opts.serviceName)
  }

  const query = params.toString()
  return query ? `/contacts?${query}` : '/contacts'
}

export function getOrderFormPrefill(searchParams: SearchParamsLike) {
  const eventType = searchParams.get('eventType')
  const serviceName = searchParams.get('service')?.trim()

  return {
    eventType:
      eventType && validEventTypes.has(eventType as OrderEventType) ? eventType : undefined,
    specialRequests: serviceName ? `Интересует услуга: ${serviceName}` : undefined,
  }
}
