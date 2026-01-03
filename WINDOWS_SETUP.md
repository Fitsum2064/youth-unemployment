# Windows Setup Guide 🪟

## Issue: npm/node not recognized

If you're getting `npm is not recognized` or `node is not recognized` errors, Node.js is installed but not in your PATH.

## Quick Fix (Temporary)

Add Node.js to PATH for the current PowerShell session:

```powershell
$env:PATH += ";C:\Program Files\nodejs"
npm run dev
```

## Permanent Fix

### Option 1: Add to PATH via System Settings

1. Press `Win + X` and select **System**
2. Click **Advanced system settings**
3. Click **Environment Variables**
4. Under **System variables**, find `Path` and click **Edit**
5. Click **New** and add: `C:\Program Files\nodejs`
6. Click **OK** on all dialogs
7. **Restart your terminal/IDE** for changes to take effect

### Option 2: Add via PowerShell (Run as Administrator)

```powershell
[Environment]::SetEnvironmentVariable(
    "Path",
    [Environment]::GetEnvironmentVariable("Path", "Machine") + ";C:\Program Files\nodejs",
    "Machine"
)
```

Then restart your terminal.

## Verify Installation

After adding to PATH, verify it works:

```powershell
node --version
npm --version
```

Both commands should return version numbers.

## Running the App

Once Node.js is in your PATH:

```powershell
cd "c:\Users\smar source\Desktop\hackathon"
npm install  # If dependencies aren't installed
npm run dev
```

The app will be available at **http://localhost:3000**

## Alternative: Use Full Path

If you don't want to modify PATH, you can always use the full path:

```powershell
& "C:\Program Files\nodejs\npm.cmd" run dev
```

