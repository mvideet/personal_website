import React from 'react';
import PropTypes from 'prop-types';

// The list and the featured post use the same 192 × 110 drawing area.
// Only the benchmark figures use measured values. The rest illustrate a method.
const guides = <path d="M6 23H186 M6 54H186 M6 85H186" stroke="currentColor" opacity=".18" />;
const speedup = (
  <>
    {guides}
    <polyline
      points="6,85 36,77.5 66,73 96,55 126,38.5 156,25 186,23.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <circle cx="6" cy="85" r="3.5" />
    <circle cx="186" cy="23.5" r="3.5" />
    <text x="4" y="68">
      1.09×
    </text>
    <text x="188" y="13" textAnchor="end">
      1.50×
    </text>
    <text x="4" y="105" fill="var(--muted)">
      512
    </text>
    <text x="188" y="105" textAnchor="end" fill="var(--muted)">
      32K tokens
    </text>
  </>
);

const throughput = (
  <>
    {guides}
    <text x="4" y="14" fill="var(--muted)">
      tokens/s
    </text>
    {['HF', 'Tuned', 'MegaRL'].map((name, i) => {
      const value = [6.1, 40.1, 67.7][i];
      return (
        <g key={name} transform={`translate(${32 + 64 * i},85)`} textAnchor="middle">
          <rect x="-18" y={-value} width="36" height={value} rx="2" opacity={i === 2 ? 1 : 0.45} />
          <text y={-value - 4}>{value}k</text>
          <text y="20" fill="var(--muted)">
            {name}
          </text>
        </g>
      );
    })}
  </>
);

const calm = (
  <>
    <text x="3" y="14" fill="var(--muted)">
      Max gain (pp)
    </text>
    {['Audio', 'AV', 'Spoof'].map((name, i) => {
      const gain = [14.52, 1.53, 8.35][i];
      return (
        <g key={name} transform={`translate(3,${37 + i * 29})`}>
          <text y="5" fill="var(--muted)">
            {name}
          </text>
          <rect x="52" y="-6" width={gain * 5.5} height="12" rx="2" />
          <text x="186" y="5" textAnchor="end">
            {gain}
          </text>
        </g>
      );
    })}
  </>
);

const maze = (
  <g
    transform="translate(15,6)"
    stroke="currentColor"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round">
    <path
      d="M0 0H162V98H0Z M0 32H36V65H17 M63 0V33H96V66H65V72 M128 0V33H162 M128 66V98"
      strokeWidth="4"
      opacity=".35"
    />
    <path d="M16 16H49V81H79V50H143V82" strokeWidth="3" strokeDasharray="4 6" />
    <circle cx="16" cy="16" r="6" fill="currentColor" />
    <circle cx="143" cy="82" r="7" strokeWidth="3" />
  </g>
);

const ppo = (
  <>
    {guides}
    <g fill="none" stroke="currentColor">
      <path d="M52 20V88 M140 20V88" strokeDasharray="3 4" opacity=".6" />
      <path d="M6 85H52L140 23H186" strokeWidth="3" />
    </g>
    <text x="6" y="15">
      clip(r)
    </text>
    <text textAnchor="middle" x="52" y="105">
      1−ε
    </text>
    <text textAnchor="middle" x="140" y="105">
      1+ε
    </text>
  </>
);

const groupRewards = (
  <>
    <path d="M6 52H186" stroke="currentColor" opacity=".4" />
    {[-24, 35, 12, -36, -18, 31].map((height, i) => (
      <rect
        key={height}
        x={11 + i * 30}
        y={52 - Math.max(0, height)}
        width="20"
        height={Math.abs(height)}
        rx="2"
        opacity={height < 0 ? 0.35 : 1}
      />
    ))}
    <text x="96" y="106" textAnchor="middle" fill="var(--muted)">
      vs. group mean
    </text>
  </>
);

const calls = (
  <>
    {['DDPM', 'Flow'].map((name, i) => (
      <g key={name} transform={`translate(5,${i * 54})`}>
        <text y="16">{name}</text>
        <text x="182" y="16" textAnchor="end" fill="var(--muted)">
          {i ? '5' : '≈20'} calls
        </text>
        {Array.from({ length: i ? 5 : 20 }, (_, j) => (
          <rect
            key={j}
            x={j * 9.2}
            y="25"
            width="6.4"
            height="18"
            rx="1.4"
            opacity={i ? 1 : 0.45}
          />
        ))}
      </g>
    ))}
  </>
);

const sparseAttention = (
  <>
    {['011000100', '110001100', '001101000', '010001001', '111000000'].map((row, y) =>
      row
        .split('')
        .map((bit, x) => (
          <rect
            key={y * 10 + x}
            x={8 + x * 20}
            y={6 + y * 20}
            width="16"
            height="16"
            rx="2"
            opacity={bit === '1' ? 1 : 0.13}
          />
        )),
    )}
  </>
);

const layers = (
  <>
    {['10100101', '01100110', '11011000'].map((row, y) => (
      <g key={row} transform={`translate(14,${11 + y * 34})`}>
        {row.split('').map((bit, x) => (
          <rect key={x} x={21 * x} width="17" height="20" rx="3" opacity={bit === '1' ? 1 : 0.22} />
        ))}
      </g>
    ))}
  </>
);

const compression = (
  <>
    {[0, 1, 2].map(i => (
      <g key={i} transform={`translate(${10 + 60 * i},10)`}>
        {[0, 1, 2].map(x => (
          <rect key={x} x={17 * x} width="13" height="18" rx="2" opacity=".6" />
        ))}
        <path
          d="M6 24L23 46L40 24 M23 24V46"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
          opacity=".55"
        />
        <rect x="10" y="52" width="26" height="20" rx="4" />
      </g>
    ))}
    <text x="96" y="104" textAnchor="middle" fill="var(--muted)">
      9 tokens → 3 latents
    </text>
  </>
);

const flow = (
  <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round">
    {[12, 31, 50, 69, 88].map((y, i) => {
      const dy = [20, 10, -2, 11, -1][i];
      return (
        <g key={y} transform={`translate(0,${y})`}>
          <path d={`M14 0L178 ${dy}`} opacity=".65" />
          <circle cx="14" r="4" />
          <circle cx="178" cy={dy} r="4" fill="currentColor" />
          <path d="M94 -4L100 0L94 4" transform={`translate(0,${dy / 2})`} />
        </g>
      );
    })}
  </g>
);

const diffusion = (
  <>
    {[0, 1, 2, 3].map(step => (
      <g key={step} transform={`translate(${27 + step * 46},46)`}>
        {Array.from({ length: 40 }, (_, i) => {
          const angle = (i * Math.PI) / 20;
          const noise = 1 - step / 3;
          return (
            <circle
              key={i}
              cx={16 * Math.cos(angle) * (1 - noise) + noise * 20 * Math.sin(i * 13)}
              cy={16 * Math.sin(angle) * (1 - noise) + noise * 33 * Math.cos(i * 17)}
              r="1.85"
              opacity=".78"
            />
          );
        })}
      </g>
    ))}
    <text x="5" y="103" fill="var(--muted)">
      noise
    </text>
    <path d="M66 98H131M125 93L131 98L125 103" stroke="currentColor" strokeWidth="2" fill="none" />
    <text x="187" y="103" textAnchor="end">
      data
    </text>
  </>
);

const cdf = (
  <>
    {guides}
    <path
      d="M6 85H24V81H44V75H64V63H84V48H104V35H124V30H144V26H164V23H186"
      stroke="currentColor"
      fill="none"
      strokeWidth="3"
    />
    <text x="6" y="15">
      F(x)
    </text>
    <text x="186" y="105" textAnchor="end">
      x
    </text>
  </>
);

const mixture = (
  <>
    {guides}
    {[0, 1, 2].map(series => (
      <polyline
        key={series}
        fill="none"
        stroke="currentColor"
        strokeWidth={series === 2 ? 3 : 1.75}
        strokeDasharray={series === 2 ? undefined : '4 4'}
        opacity={series === 2 ? 1 : 0.55}
        points={Array.from({ length: 91 }, (_, i) => {
          const x = 6 + 2 * i;
          const left = 64 * Math.exp(-0.5 * ((x - 65) / 22) ** 2);
          const right = 42 * Math.exp(-0.5 * ((x - 126) / 27) ** 2);
          return `${x},${85 - [left, right, left + right][series]}`;
        }).join(' ')}
      />
    ))}
  </>
);

const network = (
  <>
    {[
      [24, 55, 86],
      [10, 40, 70, 100],
      [38, 72],
    ].map((nodes, i, all) => (
      <g key={i} transform={`translate(${18 + 78 * i},0)`}>
        {nodes.map(y => (
          <g key={y}>
            {(all[i + 1] || []).map(target => (
              <line
                key={target}
                y1={y}
                x2="78"
                y2={target}
                stroke="currentColor"
                strokeWidth="1.5"
                opacity=".35"
              />
            ))}
            <circle cy={y} r="7" />
          </g>
        ))}
      </g>
    ))}
  </>
);

const figures = {
  '/blog/sparse-loops/': [
    'Decode speedup rises from 1.09× at 512 tokens to 1.50× at 32K.',
    speedup,
  ],
  '/megarl/': [
    'Tokens per second on an H100. Hugging Face 6.1k, tuned PyTorch 40.1k, MegaRL 67.7k.',
    throughput,
  ],
  'https://arxiv.org/abs/2602.07077': [
    'Maximum gains over uniform voting in percentage points. Audio 14.52, audiovisual 1.53, spoof detection 8.35.',
    calm,
  ],
  '/blog/grpovsppo/': ['A path through a maze from the filled dot to the goal.', maze],
  '/blog/flow_matching_robo/': [
    'About 20 network calls per control step for DDPM and 5 for flow matching.',
    calls,
  ],
  '/blog/compute_aware_arch_search': [
    'Three candidate sequences of two attention layer types.',
    layers,
  ],
  '/blog/hack-project': ['A cumulative distribution function.', cdf],
  '/blog/grpo': ['Sample rewards above and below their group mean.', groupRewards],
  '/blog/fmm': ['Straight paths between samples from two distributions.', flow],
  '/blog/diffusion': ['Noise resolving into a ring over denoising steps.', diffusion],
  '/blog/PPO': [
    'Probability ratio clipped to the interval from 1 minus epsilon to 1 plus epsilon.',
    ppo,
  ],
  '/blog/adasplash': ['Sparse attention with different active keys in each row.', sparseAttention],
  '/blog/gmm': ['Two weighted Gaussian components and their sum.', mixture],
  '/blog/CoLar': [
    'Three groups of three tokens compressed into three latent vectors.',
    compression,
  ],
  '/blog/my-math-post': [
    'A network with three inputs, four hidden units and two outputs.',
    network,
  ],
};

const PostFigure = ({ slug }) => {
  if (!figures[slug]) {
    return null;
  }
  const [label, drawing] = figures[slug];
  return (
    <svg viewBox="0 0 192 110" role="img" aria-label={label}>
      {drawing}
    </svg>
  );
};

PostFigure.propTypes = { slug: PropTypes.string.isRequired };

export default PostFigure;
