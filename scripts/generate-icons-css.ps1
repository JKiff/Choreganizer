$iconDirectory = Join-Path $PSScriptRoot "..\public\assets\icons"
$outputPath = Join-Path $PSScriptRoot "..\public\assets\icons.css"
$rows = @("/* Generated from assets/icons/*.svg for file:// compatible, color-inheriting icons. */")

Get-ChildItem $iconDirectory -Filter *.svg |
  Sort-Object Name |
  ForEach-Object {
    $id = $_.BaseName
    $svg = [System.IO.File]::ReadAllText($_.FullName)
    $encoded = [System.Uri]::EscapeDataString($svg)
    $rows += ".icon-$id{--icon:url(`"data:image/svg+xml,$encoded`")}"
  }

[System.IO.File]::WriteAllLines(
  $outputPath,
  $rows,
  [System.Text.UTF8Encoding]::new($false)
)
