Guide({ ...DCINFO('ssm', 'ssmc'), models: [['ssmc', 'C-mount'], ['ssmb', 'B4 mount']].map(([id, n]) => ({ id, n, over: DCINFO('ssm', id) })) });
