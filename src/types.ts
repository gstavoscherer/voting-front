export type VoteType = 'single' | 'multiple' | 'ranking'

export interface PollOption {
  id: number
  label: string
  position: number
}

export interface OptionResult {
  option_id: number
  label: string
  count: number
  avg_rank?: number
}

export interface Poll {
  id: string
  title: string
  vote_type: VoteType
  is_closed: boolean
  created_at: string
  options: PollOption[]
  results?: OptionResult[]
  has_voted: boolean
  is_owner: boolean
}

export interface CreatePollResponse {
  id: string
  title: string
  vote_type: string
  created_at: string
}
