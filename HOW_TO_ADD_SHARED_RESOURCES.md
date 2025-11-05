# How to Add Shared Resources (For App Creators)

This guide explains how you, as the app creator, can add resources that ALL users will see.

## Overview

The app now has TWO types of resources:
1. **Shared Resources** - Added by you (the creator), visible to ALL users
2. **Personal Resources** - Added by individual users, only visible to them

## Where to Upload Your PDF

### Step 1: Upload PDF to Cloud Storage

You need to upload your PDF to a publicly accessible location. Here are your options:

#### Option A: Google Drive (Recommended)
1. Go to [Google Drive](https://drive.google.com)
2. Upload your PDF file
3. Right-click the file → "Get link"
4. Change permissions to "Anyone with the link can view"
5. Copy the link
6. **Important**: Convert the link format:
   - Original: `https://drive.google.com/file/d/FILE_ID/view?usp=sharing`
   - Convert to: `https://drive.google.com/uc?export=download&id=FILE_ID`
   - Replace `FILE_ID` with the actual ID from your link

#### Option B: Dropbox
1. Upload your PDF to Dropbox
2. Click "Share" → "Create link"
3. Copy the link
4. Change `?dl=0` at the end to `?dl=1` (for direct download)

#### Option C: GitHub
1. Create a GitHub repository (can be private or public)
2. Upload your PDF
3. Get the raw file URL
4. Use that URL

#### Option D: Your Own Website
1. Upload the PDF to your website
2. Use the direct URL to the PDF file

### Step 2: Add Resource to Firebase

Since there's no admin panel yet, you'll add resources directly to Firebase:

1. **Go to Firebase Console**: https://console.firebase.google.com/project/discipletrack-2646a/firestore

2. **Navigate to Firestore Database**

3. **Create the `sharedResources` collection** (if it doesn't exist):
   - Click "Start collection"
   - Collection ID: `sharedResources`
   - Click "Next"

4. **Add a new document**:
   - Click "Add document"
   - Document ID: Click "Auto-ID" (or create your own)
   - Add these fields:

   ```
   Field Name: title
   Type: string
   Value: "Discipleship 101 Guide" (your resource title)

   Field Name: description
   Type: string
   Value: "A comprehensive guide to discipleship..." (brief description)

   Field Name: type
   Type: string
   Value: "pdf" (or "link" or "document")

   Field Name: category
   Type: string
   Value: "discipleship" (or "evangelism", "bible-study", "prayer", "leadership", "other")

   Field Name: url
   Type: string
   Value: "https://your-pdf-url-here.com/file.pdf" (the URL from Step 1)

   Field Name: createdAt
   Type: string
   Value: "2025-11-04T23:00:00.000Z" (current date/time in ISO format)
   ```

5. **Click "Save"**

### Step 3: Verify

1. Open your DiscipleTrack app
2. Go to the **Resources** tab
3. Make sure **"Shared"** is selected (not "My Resources")
4. You should see your resource appear!

## Example Resource Entry

Here's a complete example:

```
Document ID: auto-generated

Fields:
- title: "New Believer's Guide"
- description: "Essential teachings for new Christians covering salvation, baptism, and next steps in faith"
- type: "pdf"
- category: "discipleship"
- url: "https://drive.google.com/uc?export=download&id=1ABC123XYZ"
- createdAt: "2025-11-04T23:00:00.000Z"
```

## Categories Explained

- **discipleship**: Materials about growing in faith, mentoring, spiritual growth
- **evangelism**: Outreach tools, gospel presentations, witnessing guides
- **bible-study**: Study guides, Bible reading plans, devotionals
- **prayer**: Prayer guides, prayer lists, intercession materials
- **leadership**: Leadership development, ministry training
- **other**: Anything else

## Resource Types

- **pdf**: PDF documents (most common)
- **link**: External websites, articles, videos
- **document**: Other document types (Word, Google Docs, etc.)

## Tips

1. **Use descriptive titles**: "Discipleship 101" is better than "Guide.pdf"
2. **Write helpful descriptions**: Help users know what they're downloading
3. **Test your links**: Make sure the PDF opens/downloads correctly
4. **Organize by category**: Makes it easier for users to find what they need
5. **Keep URLs permanent**: Don't delete or move files after adding them

## Future Enhancement

In the future, we can add an admin panel where you can:
- Add/edit/delete resources through the UI
- Upload PDFs directly
- See analytics on resource usage
- Manage user accounts

For now, adding resources directly to Firebase is the way to go!

## Need Help?

If you have questions or run into issues, check:
1. Firebase Console for any error messages
2. Browser console (F12) for JavaScript errors
3. Make sure your PDF URL is publicly accessible
4. Verify all field names are spelled correctly (case-sensitive!)

---

Happy resourcing! 📚✝️
