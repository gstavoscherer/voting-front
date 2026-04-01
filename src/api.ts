import type { Poll, CreatePollResponse } from './types'

const BASE = '/vote/api'

function getVoterToken(): string {
  let token = localStorage.getItem('voter_token')
  if (!token) {
    token = crypto.randomUUID()
    localStorage.setItem('voter_token', token)
  }
  return token
}

export async function createPoll(
  title: string,
  voteType: string,
  options: string[]
): Promise<CreatePollResponse> {
  const res = await fetch(`${BASE}/polls`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Voter-Token': getVoterToken() },
    body: JSON.stringify({ title, vote_type: voteType, options }),
  })
  if (!res.ok) throw await res.json()
  return res.json()
}

export async function getPoll(id: string): Promise<Poll> {
  const res = await fetch(`${BASE}/polls/${id}`, {
    headers: { 'X-Voter-Token': getVoterToken() },
  })
  if (!res.ok) throw await res.json()
  return res.json()
}

export async function voteSingle(pollId: string, optionId: number): Promise<void> {
  const res = await fetch(`${BASE}/polls/${pollId}/vote`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Voter-Token': getVoterToken() },
    body: JSON.stringify({ option_id: optionId }),
  })
  if (!res.ok) throw await res.json()
}

export async function voteMultiple(pollId: string, optionIds: number[]): Promise<void> {
  const res = await fetch(`${BASE}/polls/${pollId}/vote`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Voter-Token': getVoterToken() },
    body: JSON.stringify({ option_ids: optionIds }),
  })
  if (!res.ok) throw await res.json()
}

export async function voteRanking(
  pollId: string,
  rankings: { option_id: number; rank: number }[]
): Promise<void> {
  const res = await fetch(`${BASE}/polls/${pollId}/vote`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Voter-Token': getVoterToken() },
    body: JSON.stringify({ rankings }),
  })
  if (!res.ok) throw await res.json()
}

export async function closePoll(pollId: string): Promise<void> {
  const res = await fetch(`${BASE}/polls/${pollId}/close`, {
    method: 'PUT',
    headers: { 'X-Voter-Token': getVoterToken() },
  })
  if (!res.ok) throw await res.json()
}
