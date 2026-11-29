param([Parameter(Mandatory)][string] $Project)

$scripts = Join-Path $Project 'Assets/Scripts'
$sequencePath = Join-Path $scripts 'LaunchSequence.cs'
$sequence = Get-Content -Raw -LiteralPath $sequencePath
if (-not $sequence.Contains('double duration = (double)op.samples / op.frequency;')) {
    throw 'Expected the original EVA Blackout opening sequence.'
}
$sequence = $sequence.Replace('AudioSettings.dspTime', 'MissionMusic.Clock')
$sequence = $sequence.Replace('double duration = (double)op.samples / op.frequency;', 'double duration = op.length > 0 ? op.length : 7.7;')
[IO.File]::WriteAllText($sequencePath, $sequence)

$musicPath = Join-Path $scripts 'MissionMusic.cs'
$music = Get-Content -Raw -LiteralPath $musicPath
if (-not $music.Contains('source.PlayScheduled(begins);')) {
    throw 'Expected the original EVA Blackout music scheduler.'
}
$clock = @'
#if UNITY_WEBGL && !UNITY_EDITOR
    // The opening and fades must advance even while the browser audio clock is suspended.
    public static double Clock => Time.unscaledTimeAsDouble;
#else
    public static double Clock => AudioSettings.dspTime;
#endif

    private AudioSource current, previous;
'@
$play = @'
#if UNITY_WEBGL && !UNITY_EDITOR
        source.PlayDelayed((float)Math.Max(0, begins - Clock));
#else
        source.PlayScheduled(begins);
#endif
'@
$seek = @'
#if UNITY_WEBGL && !UNITY_EDITOR
        if (clip.length > offset) source.time = (float)offset;
#else
        source.timeSamples = Math.Min(clip.samples - 1, (int)(offset * clip.frequency));
#endif
'@
$music = $music.Replace('AudioSettings.dspTime', 'Clock').Replace('    private AudioSource current, previous;', $clock)
$music = $music.Replace('        source.PlayScheduled(begins);', $play)
$music = $music.Replace('        source.timeSamples = Math.Min(clip.samples - 1, (int)(offset * clip.frequency));', $seek)
[IO.File]::WriteAllText($musicPath, $music)
