import React, { useEffect, useMemo, useState } from 'react';
import { getAiLearningResourceSuggestions, getAllResources } from '../api';

const providerColor = { Udemy: '#a435f0', Coursera: '#0056d2', freeCodeCamp: '#0a0a23', edX: '#02262b', 'AWS Training': '#ff9900', 'LinkedIn Learning': '#0a66c2' };

export default function LearningResources({ navigate, assessmentData }) {
  const [filter, setFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [aiPicks, setAiPicks] = useState([]);
  const [aiSummary, setAiSummary] = useState('');

  useEffect(() => {
    let mounted = true;

    getAiLearningResourceSuggestions()
      .then((aiData) => {
        if (!mounted) return;
        setAiPicks(Array.isArray(aiData?.picks) ? aiData.picks : []);
        setAiSummary(aiData?.summary || '');
      })
      .catch((aiErr) => {
        console.error('AI resource suggestions unavailable:', aiErr);
      });

    getAllResources()
      .then((data) => {
        if (!mounted) return;
        setResources(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error('Failed to load resources:', err);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const weakSkills = assessmentData
    ? Object.entries(assessmentData.skills || {}).filter(([, v]) => v < 2).map(([k]) => k)
    : [];

  const typeFilters = useMemo(() => ['All', ...new Set(resources.map((r) => r.type).filter(Boolean))], [resources]);

  const filtered = resources.filter((r) => {
    const matchFilter = filter === 'All' ? true : filter === 'Free Only' ? r.free : r.skill === filter;
    const matchType = typeFilter === 'All' ? true : r.type === typeFilter;
    return matchFilter && matchType;
  });

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-dark)', padding: '40px 20px' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 20px' }}>
        <button onClick={() => navigate('dashboard')} style={backBtn}>← Back to Dashboard</button>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 700, marginBottom: '6px' }}>Learning Resources</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '24px' }}>Curated courses and materials to bridge your skill gaps</p>

        {weakSkills.length > 0 && (
          <div style={{ marginBottom: '28px', padding: '18px 20px', background: 'rgba(79,70,229,0.1)', border: '1px solid rgba(79,70,229,0.25)', borderRadius: '14px' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--primary-light)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '8px' }}>Priority Learning Areas Based on Your Gaps</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {weakSkills.slice(0, 6).map((s) => (
                <button key={s} onClick={() => setFilter(s)} style={{ background: 'rgba(79,70,229,0.2)', border: '1px solid rgba(129,140,248,0.3)', borderRadius: '100px', padding: '4px 14px', fontSize: '12px', color: 'var(--secondary-light)', cursor: 'pointer' }}>{s}</button>
              ))}
            </div>
          </div>
        )}

        {aiPicks.length > 0 && (
          <div style={{ marginBottom: '24px', padding: '18px 20px', background: 'rgba(2,132,199,0.14)', border: '1px solid rgba(56,189,248,0.35)', borderRadius: '14px' }}>
            <div style={{ fontSize: '11px', fontWeight: 700, color: '#38bdf8', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '8px' }}>AI Recommended Real Resources</div>
            {aiSummary && <p style={{ margin: '0 0 10px 0', color: '#dbeafe', fontSize: '13px' }}>{aiSummary}</p>}
            <div style={{ display: 'grid', gap: '8px' }}>
              {aiPicks.map((item) => (
                <a
                  key={`${item.url}-${item.title}`}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'none', background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(56,189,248,0.25)', borderRadius: '10px', padding: '10px 12px', color: '#e2e8f0' }}
                >
                  <div style={{ fontSize: '13px', fontWeight: 600 }}>{item.title}</div>
                  <div style={{ fontSize: '11px', color: '#93c5fd', marginTop: '3px' }}>{item.provider} · {item.skill}</div>
                  {item.reason && <div style={{ fontSize: '12px', color: '#cbd5e1', marginTop: '4px' }}>{item.reason}</div>}
                </a>
              ))}
            </div>

            <div style={{ marginTop: 14, display: 'flex', justifyContent: 'flex-end' }}>
              <button
                onClick={() => navigate('progress')}
                style={{
                  border: 'none',
                  borderRadius: 10,
                  padding: '10px 14px',
                  cursor: 'pointer',
                  background: 'linear-gradient(145deg, #0284c7, #2563eb)',
                  color: '#f8fafc',
                  fontWeight: 700,
                  fontSize: 12,
                }}
              >
                Go to Progress Tracking
              </button>
            </div>
          </div>
        )}

        <div style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
            {typeFilters.map((t) => (
              <button key={t} onClick={() => setTypeFilter(t)} style={typeFilter === t ? activeChip : chip}>{t}</button>
            ))}
            <div style={{ width: 1, background: 'rgba(79,70,229,0.2)', margin: '0 4px' }} />
            {['All', 'Free Only'].map((f) => (
              <button key={f} onClick={() => setFilter(f)} style={filter === f ? activeChip : chip}>{f}</button>
            ))}
          </div>
        </div>

        {loading && <div style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>Loading resources...</div>}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
          {filtered.map((r) => (
            <ResourceCard key={r._id || `${r.title}-${r.provider}`} resource={r} isRecommended={weakSkills.includes(r.skill)} />
          ))}
        </div>

        {!loading && filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>No resources found for this filter.</div>
        )}

        {!loading && (
          <div style={{ marginTop: 26, display: 'flex', justifyContent: 'center' }}>
            <button
              onClick={() => navigate('progress')}
              style={{
                border: '1px solid rgba(79,70,229,0.25)',
                borderRadius: 10,
                padding: '10px 14px',
                cursor: 'pointer',
                background: 'rgba(79,70,229,0.08)',
                color: '#4338ca',
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              Continue to Progress Tracking
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function ResourceCard({ resource: r, isRecommended }) {
  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: `1px solid ${isRecommended ? 'rgba(129,140,248,0.35)' : 'rgba(79,70,229,0.15)'}`,
        borderRadius: '16px',
        padding: '22px',
        transition: 'all 0.25s ease',
        position: 'relative',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.3)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
    >
      {isRecommended && (
        <div style={{ position: 'absolute', top: 14, right: 14, fontSize: '10px', fontWeight: 700, color: 'var(--primary-light)', background: 'rgba(79,70,229,0.2)', padding: '2px 8px', borderRadius: '100px', letterSpacing: '0.05em' }}>RECOMMENDED</div>
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
        <div style={{ width: 32, height: 32, borderRadius: '8px', background: `${providerColor[r.provider] || 'var(--primary)'}33`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 700, color: providerColor[r.provider] || 'var(--primary-light)', border: `1px solid ${providerColor[r.provider] || 'var(--primary)'}44` }}>
          {(r.provider || '?').charAt(0)}
        </div>
        <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{r.provider}</div>
        <div style={{ marginLeft: 'auto', fontSize: '10px', padding: '2px 8px', borderRadius: '100px', background: r.free ? 'rgba(16,185,129,0.15)' : 'rgba(124,58,237,0.15)', color: r.free ? '#10b981' : 'var(--secondary-light)', fontWeight: 600, border: `1px solid ${r.free ? 'rgba(16,185,129,0.3)' : 'rgba(124,58,237,0.3)'}` }}>
          {r.free ? 'FREE' : 'PAID'}
        </div>
      </div>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '14px', fontWeight: 700, marginBottom: '6px', lineHeight: 1.4 }}>{r.title}</h3>
      <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '12px' }}>{r.skill}{r.estimatedDuration ? ` · ${r.estimatedDuration}` : ''}</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
        <span>{r.duration ? `⏱ ${r.duration}` : '⏱ N/A'}</span>
        <span>{r.rating ? `★ ${r.rating}` : '★ N/A'}</span>
        <span style={{ background: 'rgba(79,70,229,0.15)', padding: '2px 8px', borderRadius: '4px', color: 'var(--primary-light)' }}>{r.type || 'Resource'}</span>
      </div>
      <a href={r.url} target="_blank" rel="noopener noreferrer" style={{ display: 'block', textDecoration: 'none', textAlign: 'center', width: '100%', boxSizing: 'border-box', padding: '9px', background: 'rgba(79,70,229,0.15)', border: '1px solid rgba(79,70,229,0.3)', borderRadius: '8px', color: 'var(--primary-light)', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 600, transition: 'all 0.2s' }}>
        View Course →
      </a>
    </div>
  );
}

const backBtn = { background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '13px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '6px', padding: 0 };
const chip = { padding: '6px 14px', borderRadius: '100px', border: '1px solid rgba(79,70,229,0.2)', background: 'transparent', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '12px', fontWeight: 500, fontFamily: 'var(--font-body)', transition: 'all 0.2s' };
const activeChip = { ...chip, background: 'linear-gradient(135deg, rgba(79,70,229,0.4), rgba(124,58,237,0.3))', borderColor: 'rgba(129,140,248,0.5)', color: '#c4b5fd' };
