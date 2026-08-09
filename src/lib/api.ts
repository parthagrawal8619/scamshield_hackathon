import { supabase } from './supabase';
import type { AnalysisInput, AnalysisResult, StoredAnalysis } from './analyzer';

export async function saveAnalysis(input: AnalysisInput, result: AnalysisResult): Promise<void> {
  if (!supabase) return;
  const truncated = input.text.length > 500 ? input.text.slice(0, 500) + '…' : input.text;
  const { error } = await supabase.from('analyses').insert({
    input_type: input.type,
    input_text: truncated,
    risk_score: result.risk_score,
    risk_level: result.risk_level,
    scam_type: result.scam_type,
    red_flags: result.red_flags,
    recommendations: result.recommendations,
    summary: result.summary,
  });
  if (error) console.warn('Failed to save analysis:', error.message);
}

export async function fetchRecentAnalyses(limit = 3): Promise<StoredAnalysis[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('analyses')
    .select('id, input_type, input_text, risk_score, risk_level, scam_type, red_flags, recommendations, summary, created_at')
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) {
    console.warn('Failed to fetch analyses:', error.message);
    return [];
  }
  return (data ?? []) as StoredAnalysis[];
}

export async function fetchDashboardStats(): Promise<{
  messagesAnalyzed: number;
  highRisk: number;
  scamsReported: number;
}> {
  if (!supabase) return { messagesAnalyzed: 0, highRisk: 0, scamsReported: 0 };
  const [a, r, high] = await Promise.all([
    supabase.from('analyses').select('id', { count: 'exact', head: true }),
    supabase.from('reports').select('id', { count: 'exact', head: true }),
    supabase.from('analyses').select('risk_level').in('risk_level', ['HIGH RISK', 'CRITICAL']),
  ]);
  return {
    messagesAnalyzed: a.count ?? 0,
    scamsReported: r.count ?? 0,
    highRisk: high.data?.length ?? 0,
  };
}

export async function submitReport(payload: {
  category: string;
  message: string;
  url: string;
  description: string;
}): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase.from('reports').insert({
    category: payload.category,
    message: payload.message,
    url: payload.url,
    description: payload.description,
  });
  if (error) {
    console.warn('Failed to submit report:', error.message);
    return false;
  }
  return true;
}
