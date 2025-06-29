
import React, { useRef } from 'react';
import { Editor } from '@tinymce/tinymce-react';
import type { Editor as TinyMCEEditor } from 'tinymce';

interface BlobInfo {
  blob(): Blob;
  filename(): string;
  base64(): string;
}


interface FilePickerMeta {
  filetype: 'file' | 'image' | 'media';
  fieldname: string;
}

const RichTextEditor = () => {
  const editorRef = useRef<TinyMCEEditor | null>(null);
  const PLACEHOLDER_TEXT = 'Write your content here...';


  const handleSave = () => {
    if (editorRef.current) {
      const content = editorRef.current.getContent();
      console.log('Saved content:', content);
    }
  };

  return (
    <div>
      <Editor
        onInit={(_, editor) => {
          editorRef.current = editor;

           editor.on('focus', () => {
            const plainText = editor.getContent({ format: 'text' }).trim();
            if (plainText === PLACEHOLDER_TEXT) {
              editor.setContent('');
            }
          });

          editor.on('blur', () => {
            const plainText = editor.getContent({ format: 'text' }).trim();
            if (!plainText) {
              editor.setContent(`<p style="color:gray;">${PLACEHOLDER_TEXT}</p>`);
            }
          });

          // Initial placeholder
          editor.setContent(`<p style="color:gray;">${PLACEHOLDER_TEXT}</p>`);
        
        }}
        apiKey="7ev4soi0997irmucipkmkeekowwgph6dxlo3yrhhoonc2ojr"
        initialValue="<p>Write your content here...</p>"
        init={{
          height: 500,
          convert_urls: false,
          menubar: true,
          plugins: [
            'advlist', 'autolink', 'lists', 'link', 'image', 'charmap', 'preview',
            'anchor', 'searchreplace', 'visualblocks', 'code', 'fullscreen',
            'insertdatetime', 'media', 'table', 'help', 'wordcount',
            'emoticons', 'checklist', 'lineheight'
          ],
          toolbar: [
            'undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table |',
            'align lineheight | checklist numlist bullist indent outdent | emoticons charmap | removeformat | code'
          ],

          // images_upload_handler: (
          //   blobInfo: BlobInfo,
          //   success: (url: string) => void,
          //   failure: (error: string) => void
          // ) => {
          //   try {
          //     const reader = new FileReader();
          //     reader.onload = () => {
          //       const base64 = reader.result as string;
          //       success(base64);
          //     };
          //     reader.onerror = () => failure('Error reading image file');
          //     reader.readAsDataURL(blobInfo.blob());
          //   } catch (err) {
          //     console.error('Image upload failed:', err);
          //     failure('Unexpected error');
          //   }
          // },

          file_picker_types: 'file image media',
          // file_picker_callback: (
          //   callback: (url: string, meta?: { title?: string }) => void,
          //   value: string,
          //   meta: FilePickerMeta
          // ) => {
          //   const input = document.createElement('input');
          //   input.setAttribute('type', 'file');

          //   if (meta.filetype === 'image') {
          //     input.setAttribute('accept', 'image/*');
          //   } else if (meta.filetype === 'media') {
          //     input.setAttribute('accept', 'video/*');
          //   }

          //   input.onchange = () => {
          //     const file = input.files?.[0];
          //     if (!file) return;

          //     const reader = new FileReader();
          //     reader.onload = () => {
          //       const base64 = reader.result as string;
          //       if (meta.filetype === 'media') {
          //         const html = `
          //           <video controls style="max-width: 100%;">
          //             <source src="${base64}" type="${file.type}" />
          //             Your browser does not support video playback.
          //           </video>
          //         `;
          //         callback(html, { title: file.name });
          //       } else {
          //         callback(base64, { title: file.name });
          //       }
          //     };
          //     reader.onerror = () => console.error('Failed reading file');
          //     reader.readAsDataURL(file);
          //   };

          //   input.click();
          // },

          content_style:
            'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }',
        }}
      />
      <button onClick={handleSave} style={{ marginTop: '10px' }}>
        Save Content
      </button>
    </div>
  );
};

export default RichTextEditor;


// place holder for rich text editor

