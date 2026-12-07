import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { generateRecommendation, getAiCareerRecommendationInsight, getAiMasterPlan, getAllCareerPaths, getMyAssessment, getMyRecommendation, saveAssessment } from '../api';

export default function CareerRecommendation({ navigate, assessmentData }) {
  const [recommendation, setRecommendation] = useState(null);
  const [careerPaths, setCareerPaths] = useState([]);
  const [loading, setLoading] = useState(true);
  const [regenerating, setRegenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [aiInsight, setAiInsight] = useState(null);
  const [aiPlan, setAiPlan] = useState(null);

  const ensureAssessmentInBackend = useCallback(async () => {
    const backendAssessment = await getMyAssessment();
    if (backendAssessment) return;
    if (!assessmentData) return;

    const payload = {
      ...assessmentData,
      source: assessmentData?.source || 'manual',
    };
    await saveAssessment(payload);
  }, [assessmentData]);

  const load = useCallback(async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      await ensureAssessmentInBackend();
      const [paths, existing] = await Promise.all([getAllCareerPaths(), getMyRecommendation()]);
      setCareerPaths(Array.isArray(paths) ? paths : []);

      if (existing && Array.isArray(existing.recommendations) && existing.recommendations.length > 0) {
        setRecommendation(existing);
      } else {
        const generated = await generateRecommendation();
        setRecommendation(generated || null);
      }

      try {
        const [insight, plan] = await Promise.all([
          getAiCareerRecommendationInsight(),
          getAiMasterPlan(false),
        ]);
        setAiInsight(insight);
        setAiPlan(plan);
      } catch (aiErr) {
        console.error('AI recommendation insight unavailable:', aiErr);
      }
    } catch (err) {
      console.error('Failed to load recommendations:', err);
      setErrorMsg(err?.message || 'Could not load recommendations.');
    } finally {
      setLoading(false);
    }
  }, [ensureAssessmentInBackend]);

  useEffect(() => {
    load();
  }, [load]);

  const regenerate = async () => {
    setRegenerating(true);
    setErrorMsg('');
    try {
      await ensureAssessmentInBackend();
      await generateRecommendation();
      const [fresh, plan] = await Promise.all([getMyRecommendation(), getAiMasterPlan(true)]);
      setRecommendation(fresh || null);
      setAiPlan(plan || null);
    } catch (err) {
      setErrorMsg(err?.message || 'Regeneration failed.');
    } finally {
      setRegenerating(false);
    }
  };

  const ranked = useMemo(() => {
    const rows = recommendation?.recommendations || [];
    return [...rows].sort((a, b) => b.matchScore - a.matchScore);
  }, [recommendation]);

  const top = ranked[0];
  const detailMap = useMemo(() => {
    const map = {};
    careerPaths.forEach((c) => {
      map[c.title] = c;
    });
    return map;
  }, [careerPaths]);

  if (!assessmentData) {
    return (
      <div style={pageStyle}>
        <div style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center', padding: '80px 20px' }}>
          <div style={{ fontSize: '48px', marginBottom: '20px' }}>✦</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', marginBottom: '12px' }}>No Assessment Data</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Complete your skill assessment first to get personalized career recommendations.</p>
          <button onClick={() => navigate('skill-assessment')} style={primaryBtn}>Take Assessment →</button>
        </div>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '0 20px' }}>
        <button onClick={() => navigate('dashboard')} style={backBtn}>← Back to Dashboard</button>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 700, marginBottom: '6px' }}>Career Recommendations</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '32px' }}>Based on your assessment, here are your top backend-generated career matches</p>

        <div style={{ display: 'flex', gap: '10px', marginBottom: '16px', flexWrap: 'wrap' }}>
          <button onClick={regenerate} disabled={regenerating} style={{ ...primaryBtn, opacity: regenerating ? 0.7 : 1 }}>
            {regenerating ? 'Regenerating...' : 'Regenerate Recommendations'}
          </button>
          <button onClick={load} style={secondaryBtn}>Reload</button>
        </div>

        {!!errorMsg && <div style={{ color: '#fda4af', marginBottom: '12px', fontSize: '13px' }}>{errorMsg}</div>}

        {loading && <div style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>Loading recommendations...</div>}

        {!loading && !top && (
          <div style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>No recommendation data available yet.</div>
        )}

        {top && (
          <div style={{ marginBottom: '32px', padding: '32px', background: 'linear-gradient(135deg, rgba(79,70,229,0.18), rgba(124,58,237,0.12))', border: '1px solid rgba(129,140,248,0.35)', borderRadius: '20px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(79,70,229,0.15), transparent)', pointerEvents: 'none' }} />
            <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--primary-light)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '12px' }}>Best Match</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px', flexWrap: 'wrap' }}>
              <div style={{ fontSize: '48px' }}>✦</div>
              <div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, background: 'linear-gradient(135deg,var(--primary-light),var(--accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{top.careerTitle}</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>{detailMap[top.careerTitle]?.description || 'Career description unavailable.'}</p>
              </div>
              <div style={{ marginLeft: 'auto', textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '48px', fontWeight: 800, color: 'var(--primary-light)', lineHeight: 1 }}>{top.matchScore}%</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Match Score</div>
              </div>
            </div>

            <div style={{ height: 8, background: 'rgba(79,70,229,0.15)', borderRadius: 4, marginBottom: '16px' }}>
              <div style={{ height: '100%', width: `${top.matchScore}%`, background: 'linear-gradient(90deg, var(--primary), var(--secondary))', borderRadius: 4, transition: 'width 0.8s ease' }} />
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '20px', flexWrap: 'wrap' }}>
              <button onClick={() => navigate('skill-gap')} style={primaryBtn}>View Skill Gap Analysis →</button>
            </div>
          </div>
        )}

        {aiInsight && (
          <div style={{ marginBottom: '24px', padding: '22px', background: 'rgba(12,18,42,0.65)', border: '1px solid rgba(56,189,248,0.25)', borderRadius: '16px' }}>
            <div style={{ fontSize: '11px', fontWeight: 700, color: '#38bdf8', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '10px' }}>AI Career Insight</div>
            <p style={{ color: '#dbeafe', fontSize: '14px', marginBottom: '12px' }}>{aiInsight.summary}</p>

            {Array.isArray(aiInsight.strengths) && aiInsight.strengths.length > 0 && (
              <div style={{ marginBottom: '8px' }}>
                <div style={{ fontSize: '12px', color: '#93c5fd', marginBottom: '6px' }}>Strengths</div>
                <ul style={{ margin: 0, paddingLeft: '18px', color: '#cbd5e1', fontSize: '13px' }}>
                  {aiInsight.strengths.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {Array.isArray(aiInsight.focusAreas) && aiInsight.focusAreas.length > 0 && (
              <div style={{ marginBottom: '8px' }}>
                <div style={{ fontSize: '12px', color: '#93c5fd', marginBottom: '6px' }}>Focus Areas</div>
                <ul style={{ margin: 0, paddingLeft: '18px', color: '#cbd5e1', fontSize: '13px' }}>
                  {aiInsight.focusAreas.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {aiInsight.nextStep && <p style={{ color: '#bae6fd', fontSize: '13px', margin: '8px 0 0 0' }}><b>Next step:</b> {aiInsight.nextStep}</p>}
          </div>
        )}

        {Array.isArray(aiPlan?.careers) && aiPlan.careers.length > 0 && (
          <div style={{ marginBottom: '24px', padding: '20px', background: 'rgba(15,23,42,0.7)', border: '1px solid rgba(56,189,248,0.25)', borderRadius: '16px' }}>
            <div style={{ fontSize: '11px', fontWeight: 700, color: '#38bdf8', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '10px' }}>AI Suggested Career List</div>
            <div style={{ display: 'grid', gap: '10px' }}>
              {aiPlan.careers.map((row) => (
                <div key={row.careerTitle} style={{ background: 'rgba(30,41,59,0.75)', border: '1px solid rgba(56,189,248,0.2)', borderRadius: '10px', padding: '10px 12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                    <div style={{ color: '#e2e8f0', fontSize: '14px', fontWeight: 600 }}>{row.careerTitle}</div>
                    <div style={{ color: '#7dd3fc', fontSize: '13px', fontWeight: 700 }}>{row.matchScore}%</div>
                  </div>
                  {row.reason && <div style={{ color: '#cbd5e1', fontSize: '12px', marginTop: '4px' }}>{row.reason}</div>}
                </div>
              ))}
            </div>
          </div>
        )}

        <h2 style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-secondary)', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '16px' }}>All Career Matches</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {ranked.map((row, i) => (
            <div key={row.careerTitle} style={{ display: 'flex', alignItems: 'center', gap: '16px', background: 'var(--bg-card)', border: `1px solid ${i === 0 ? 'rgba(129,140,248,0.3)' : 'rgba(79,70,229,0.15)'}`, borderRadius: '14px', padding: '16px 20px' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 800, color: i === 0 ? 'var(--primary-light)' : '#475569', width: 28, textAlign: 'center', flexShrink: 0 }}>{i + 1}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <div style={{ fontSize: '15px', fontWeight: 600, fontFamily: 'var(--font-display)' }}>{row.careerTitle}</div>
                </div>
                <div style={{ height: 4, background: 'rgba(79,70,229,0.1)', borderRadius: 2 }}>
                  <div style={{ height: '100%', width: `${row.matchScore}%`, background: row.matchScore >= 70 ? '#10b981' : row.matchScore >= 50 ? 'var(--primary-light)' : '#f59e0b', borderRadius: 2, transition: 'width 0.6s ease' }} />
                </div>
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700, color: row.matchScore >= 70 ? '#10b981' : row.matchScore >= 50 ? 'var(--primary-light)' : '#f59e0b', flexShrink: 0 }}>{row.matchScore}%</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const pageStyle = { minHeight: '100vh', background: 'var(--bg-dark)', padding: '40px 20px' };
const backBtn = { background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '13px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '6px', padding: 0 };
const primaryBtn = { background: 'linear-gradient(135deg, var(--primary), var(--secondary))', color: 'var(--text-primary)', border: 'none', borderRadius: '10px', padding: '12px 24px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '14px', boxShadow: '0 4px 16px rgba(79,70,229,0.35)' };
const secondaryBtn = { background: 'transparent', color: 'var(--primary-light)', border: '1px solid rgba(79,70,229,0.3)', borderRadius: '10px', padding: '12px 20px', cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '14px' };
