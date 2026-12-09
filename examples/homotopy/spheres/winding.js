# https://vesper.cicada71.net/#p=zrZRNbuQ2EIX3OsVDa9PqsRmpf-Q2gixygtkEyLoklbqJsEmFLLVsDAZwggSY7HOEINfJHfokCaXW2EYMTBbZSeJ7VR_Jp0rxvbaNtgeQd71tQDg6w7g8_Q45MtreNnRiK2Rw8K7v4NpxgaztTR9UkuJbGOc6yJEEg7ZNwADRJw5zzaiv2YonM1WvyVonqDhJUTsr2vauD-YRDbfOn7iBtuLgLL-sSmh027JnK7D9qWIP1ybp1EvhvTWP0ccH9hhQGxc4jL0j3g1oJHGBp6Vm_BwZI0WUNTqItrXg6E5OXPeI2lAIHG4QHP56uvz80_K67QyX337F5Zc_VJKEmi3jvswfdtscbRewydH0nkQ7i_ukovqHw3QQaV7mVVEmZ80DHnC7Vmul1mqNx-fnJEkR-koMg3rvPKG3DXtDj1g2ngaLVvsgI1Ok7oyTgKAFzkJclyUdGRZhNMzd3BJpXhV3mxxpsV3Tbo10TVval0k4UsMeudrhHXK1XYVlqVZm-WOGW0iGV8U8BxT7PElER77F22eyGPknRSQcrgmb7myB1rsTcrWGOGymDb-UkdUnEg6Troiq7deTwlXVP9msPJMcOSQdeTpheCmEO4-72StVgikwtH3fy1V6dc4EZbQUs0Vt1W6yhJNzcpy5xsRqOz6fdNMYnqqxeF3Hg9utaheWfXYzvQRtl32GPpYU6lE74zzSotnsdncYdCNHFNu5-pTNYYzHG79NbP6y3bJQm-mminJsu1_12eq6rwwrxG_Dqp8uM7v5siHiPhv-hX1HzV3bXrE3kdroM6Njf9tGKgg_CM6a8OHy9OfHETgkhio2WAz4Bh9a45xfDqsiz7Ovijz_uAAJcpWXyNX9Z-mrkODy6dMUpWfpfpMkNXXjX7W4zpzX5_Z5rHxpqMy2dzE1o3Wed_P80HHciOuccQddk4G2Z_KarKhrgDdqF-NznyQi4f8BenPAzePtu_9KR4KNKuFJGIXKd38D&play=1&loop=1
# Winding around a hole — the fundamental group of the annulus.
# A loop that winds w times around the central hole cannot be
# continuously deformed into one that winds a different number of
# times. Only integer w closes the loop, and those closed loops are
# the distinct homotopy classes, so π₁(annulus) ≅ ℤ.

scene 960x540 fps 30 duration 9
background #060b16
view x -2.2..2.2 y -2.2..2.2

# subtle aurora underlay (drawn first, so the plots sit on top)
palette deep #060b16 #0b1730 #142a52 #2a4a86
shader 0.5 + 0.4*s(6.*l(q) - t) palette deep res 180

title "π₁(annulus) ≅ ℤ" subtitle "the winding number" from 0.2 to 3.2

# the winding animates from 1 to 4; the wobble breathes
param w from 1 to 4 over 0.8..6 ease inOut
param breathe from 0.6 to 1 over 0..4.5 ease smooth

# the hole in the middle
parametric 0.55*cos(u), 0.55*sin(u) u 0..tau color #1d3557 width 14

# the loop, wound w times around the hole
parametric (1.35 + 0.16*cos(8*u)*breathe) * cos(w*u + 0.4), (1.35 + 0.16*cos(8*u)*breathe) * sin(w*u + 0.4) u 0..tau color #7ad7ff width 3

# live per-frame text via {…} holes
label "w = {floor(w*100)/100}" at 0.06 0.9
label "winding number ∈ ℤ" at 0.06 0.83

caption "A loop wound w times cannot be continuously deformed into one wound w + 1 times — the integer is a topological invariant." from 3.5 to 9

tts "A loop wound w times cannot be continuously deformed into one wound a different number of times. The integer is a topological invariant." at 3.6 rate 1.05
