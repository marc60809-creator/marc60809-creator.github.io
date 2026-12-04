param(
  [int]$Port = 8080
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$dataDir = Join-Path $root 'data'
$uploadsDir = Join-Path $root 'assets\uploads'
$postsFile = Join-Path $dataDir 'board-posts.json'
$wishesFile = Join-Path $dataDir 'wishes.json'

New-Item -ItemType Directory -Force -Path $dataDir, $uploadsDir | Out-Null

$mimeTypes = @{
  '.html' = 'text/html; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.js'   = 'application/javascript; charset=utf-8'
  '.mjs'  = 'application/javascript; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'
  '.jpg'  = 'image/jpeg'
  '.jpeg' = 'image/jpeg'
  '.png'  = 'image/png'
  '.svg'  = 'image/svg+xml'
  '.webp' = 'image/webp'
  '.ico'  = 'image/x-icon'
}

function Send-Json($res, $obj, [int]$status = 200) {
  $json = ConvertTo-Json -InputObject $obj -Depth 10 -Compress
  $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
  $res.StatusCode = $status
  $res.ContentType = 'application/json; charset=utf-8'
  $res.Headers.Add('Cache-Control', 'no-cache')
  $res.ContentLength64 = $bytes.Length
  $res.OutputStream.Write($bytes, 0, $bytes.Length)
}

function Read-RequestBody($req) {
  $reader = New-Object System.IO.StreamReader($req.InputStream, [System.Text.Encoding]::UTF8)
  try {
    return $reader.ReadToEnd()
  } finally {
    $reader.Dispose()
  }
}

function Load-JsonArray($filePath) {
  if (Test-Path -LiteralPath $filePath) {
    $raw = [System.IO.File]::ReadAllText($filePath, [System.Text.Encoding]::UTF8)
    if (-not [string]::IsNullOrWhiteSpace($raw)) {
      $parsed = ConvertFrom-Json -InputObject $raw
      if ($parsed -is [System.Array]) { return @($parsed) }
      if ($null -ne $parsed) { return @($parsed) }
    }
  }
  return @()
}

function Save-JsonArray($filePath, $items) {
  $arr = @($items)
  $json = ConvertTo-Json -InputObject $arr -Depth 10
  if ($arr.Count -eq 1) {
    $json = "[$json]"
  } elseif ($arr.Count -eq 0) {
    $json = "[]"
  }
  [System.IO.File]::WriteAllText($filePath, $json, [System.Text.Encoding]::UTF8)
}

function Load-Posts() { return Load-JsonArray $postsFile }
function Save-Posts($posts) { Save-JsonArray $postsFile $posts }
function Load-Wishes() { return Load-JsonArray $wishesFile }
function Save-Wishes($wishes) { Save-JsonArray $wishesFile $wishes }

$listener = New-Object System.Net.HttpListener
$prefix = "http://localhost:$Port/"
$listener.Prefixes.Add($prefix)
$listener.Start()

Write-Host "Mark & Purin 3D Storefront + Fan Board API running at $prefix" -ForegroundColor Green
Write-Host "Serving directory: $root"
Write-Host "Press Ctrl+C to stop."

try {
  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $req = $context.Request
    $res = $context.Response

    try {
      $path = [System.Uri]::UnescapeDataString($req.Url.AbsolutePath)

      # --- API: GET /api/wishes ---
      if ($path -eq '/api/wishes' -and $req.HttpMethod -eq 'GET') {
        $wishes = Load-Wishes
        Send-Json $res @{ ok = $true; wishes = @($wishes) } 200
        $res.Close()
        continue
      }

      # --- API: POST /api/wishes ---
      if ($path -eq '/api/wishes' -and $req.HttpMethod -eq 'POST') {
        $body = Read-RequestBody $req
        $payload = ConvertFrom-Json -InputObject $body

        $author = "$($payload.author)".Trim()
        $wish = "$($payload.wish)".Trim()
        $color = "$($payload.color)".Trim()
        if ([string]::IsNullOrWhiteSpace($author)) { $author = '匿名許願人' }
        if ([string]::IsNullOrWhiteSpace($color)) { $color = 'gold' }
        if ([string]::IsNullOrWhiteSpace($wish)) {
          Send-Json $res @{ ok = $false; error = 'Wish text is required' } 400
          $res.Close()
          continue
        }

        $newWish = [PSCustomObject]@{
          id        = "wish-$([DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds())"
          author    = $author.Substring(0, [Math]::Min(20, $author.Length))
          wish      = $wish.Substring(0, [Math]::Min(180, $wish.Length))
          color     = $color
          createdAt = (Get-Date -Format 'MM/dd HH:mm')
        }

        $wishes = @(Load-Wishes)
        $updated = @($newWish) + $wishes
        Save-Wishes $updated

        Send-Json $res @{ ok = $true; wish = $newWish } 201
        $res.Close()
        continue
      }

      # --- API: GET /api/posts ---
      if ($path -eq '/api/posts' -and $req.HttpMethod -eq 'GET') {
        $posts = Load-Posts
        Send-Json $res @{ ok = $true; posts = @($posts) } 200
        $res.Close()
        continue
      }

      # --- API: POST /api/posts ---
      if ($path -eq '/api/posts' -and $req.HttpMethod -eq 'POST') {
        $body = Read-RequestBody $req
        $payload = ConvertFrom-Json -InputObject $body

        $author = "$($payload.author)".Trim()
        $message = "$($payload.message)".Trim()
        $tag = "$($payload.tag)".Trim()
        if ([string]::IsNullOrWhiteSpace($author)) { $author = '布丁同好' }
        if ([string]::IsNullOrWhiteSpace($tag)) { $tag = 'purin' }
        if ([string]::IsNullOrWhiteSpace($message)) {
          Send-Json $res @{ ok = $false; error = 'Message is required' } 400
          $res.Close()
          continue
        }

        $photoUrl = ''
        $photoData = "$($payload.photoDataUrl)"
        if ($photoData -match '^data:image/(jpeg|jpg|png|webp);base64,(.+)$') {
          $ext = if ($Matches[1] -eq 'png') { 'png' } elseif ($Matches[1] -eq 'webp') { 'webp' } else { 'jpg' }
          $b64 = $Matches[2]
          $imgBytes = [System.Convert]::FromBase64String($b64)
          $fileName = "fan-$(Get-Date -Format 'yyyyMMdd-HHmmss')-$([System.Guid]::NewGuid().ToString('N').Substring(0,6)).$ext"
          $outPath = Join-Path $uploadsDir $fileName
          [System.IO.File]::WriteAllBytes($outPath, $imgBytes)
          $photoUrl = "assets/uploads/$fileName"
        }

        $newPost = [PSCustomObject]@{
          id        = "post-$([DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds())"
          author    = $author.Substring(0, [Math]::Min(24, $author.Length))
          tag       = $tag
          message   = $message.Substring(0, [Math]::Min(500, $message.Length))
          photoUrl  = $photoUrl
          createdAt = (Get-Date -Format 'yyyy-MM-dd HH:mm')
          likes     = 0
          pinned    = $false
          replies   = @()
        }

        $posts = @(Load-Posts)
        $updated = @($newPost) + $posts
        Save-Posts $updated

        Send-Json $res @{ ok = $true; post = $newPost } 201
        $res.Close()
        continue
      }

      # --- API: POST /api/posts/like ---
      if ($path -eq '/api/posts/like' -and $req.HttpMethod -eq 'POST') {
        $body = Read-RequestBody $req
        $payload = ConvertFrom-Json -InputObject $body
        $postId = "$($payload.id)"
        $delta = if ($payload.delta -eq -1) { -1 } else { 1 }

        $posts = @(Load-Posts)
        $target = $null
        foreach ($p in $posts) {
          if ($p.id -eq $postId) {
            $p.likes = [Math]::Max(0, [int]$p.likes + $delta)
            $target = $p
            break
          }
        }
        if ($null -ne $target) {
          Save-Posts $posts
          Send-Json $res @{ ok = $true; likes = $target.likes } 200
        } else {
          Send-Json $res @{ ok = $false; error = 'Post not found' } 404
        }
        $res.Close()
        continue
      }

      # --- API: POST /api/posts/reply ---
      if ($path -eq '/api/posts/reply' -and $req.HttpMethod -eq 'POST') {
        $body = Read-RequestBody $req
        $payload = ConvertFrom-Json -InputObject $body
        $postId = "$($payload.id)"
        $author = "$($payload.author)".Trim()
        $text = "$($payload.text)".Trim()
        if ([string]::IsNullOrWhiteSpace($author)) { $author = '同好旅人' }
        if ([string]::IsNullOrWhiteSpace($text)) {
          Send-Json $res @{ ok = $false; error = 'Reply text is required' } 400
          $res.Close()
          continue
        }

        $posts = @(Load-Posts)
        $target = $null
        $newReply = [PSCustomObject]@{
          id        = "rep-$([DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds())"
          author    = $author.Substring(0, [Math]::Min(24, $author.Length))
          text      = $text.Substring(0, [Math]::Min(240, $text.Length))
          createdAt = (Get-Date -Format 'MM/dd HH:mm')
        }
        foreach ($p in $posts) {
          if ($p.id -eq $postId) {
            $existing = if ($null -ne $p.replies) { @($p.replies) } else { @() }
            $p.replies = @($existing + $newReply)
            $target = $p
            break
          }
        }
        if ($null -ne $target) {
          Save-Posts $posts
          Send-Json $res @{ ok = $true; reply = $newReply } 201
        } else {
          Send-Json $res @{ ok = $false; error = 'Post not found' } 404
        }
        $res.Close()
        continue
      }

      # --- Static File Serving ---
      $relPath = $path.TrimStart('/')
      if ([string]::IsNullOrWhiteSpace($relPath)) {
        $relPath = 'index.html'
      }

      $fullPath = [System.IO.Path]::GetFullPath((Join-Path $root $relPath))
      if (-not $fullPath.StartsWith($root, [System.StringComparison]::OrdinalIgnoreCase)) {
        $res.StatusCode = 403
        $res.Close()
        continue
      }

      if (Test-Path -LiteralPath $fullPath -PathType Leaf) {
        $ext = [System.IO.Path]::GetExtension($fullPath).ToLowerInvariant()
        $res.ContentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { 'application/octet-stream' }
        $res.Headers.Add('Cache-Control', 'no-cache')
        $bytes = [System.IO.File]::ReadAllBytes($fullPath)
        $res.ContentLength64 = $bytes.Length
        $res.OutputStream.Write($bytes, 0, $bytes.Length)
        $res.StatusCode = 200
      } else {
        $res.StatusCode = 404
        $msg = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found: $relPath")
        $res.ContentLength64 = $msg.Length
        $res.OutputStream.Write($msg, 0, $msg.Length)
      }
      $res.Close()
    } catch {
      try {
        Send-Json $res @{ ok = $false; error = $_.Exception.Message } 500
        $res.Close()
      } catch {}
    }
  }
} finally {
  $listener.Stop()
  $listener.Close()
}
