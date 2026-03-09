import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';   

export default function NoteInput({
  title, setTitle,
  content, setContent,
  tag, setTag,
  color, setColor,
  isEditing,
  saveNote
}) {
  // Quill toolbar 
  const modules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],               // heading
      ['bold', 'italic', 'underline', 'strike'],      // text
      [{ 'color': [] }, { 'background': [] }],        // text and backround 
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],   // number 
      [{ 'align': [] }],                              // alignment
      ['link', 'image', 'video'],                     // link pic vid
      ['clean']                                       //  formett 
    ],
  };

  const formats = [
    'header', 'bold', 'italic', 'underline', 'strike',
    'color', 'background',
    'list', 'bullet',
    'align',
    'link', 'image', 'video'
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-10 transition-colors">
      {/* title input */}
      <input
        type="text"
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="writen title input..."
        className="w-full p-3 mb-4 border-b border-gray-300 dark:border-gray-600 
                   bg-transparent focus:outline-none text-lg font-medium 
                   text-gray-900 dark:text-gray-100"
      />

      {/* Quill Rich Text Editor */}
      <div className="mb-5 border border-gray-300 dark:border-gray-600 rounded overflow-hidden bg-white dark:bg-gray-900">
        <ReactQuill
          theme="snow"
          value={content}
          onChange={setContent}
          modules={modules}
          formats={formats}
          placeholder="writen note here ... "
          className="h-80 text-gray-900 dark:text-gray-100"
        />
      </div>

      {/* tag and color */}
      <div className="flex flex-col sm:flex-row gap-4 mb-5">
        <input
          type="text"
          value={tag}
          onChange={e => setTag(e.target.value)}
          placeholder="tag (exm : red , nessarry ,)"
          className="flex-1 p-3 border border-gray-300 dark:border-gray-600 rounded 
                     bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        />

        <div className="flex items-center gap-3">
          <label className="text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap">
            Note color:
          </label>
          <input
            type="color"
            value={color}
            onChange={e => setColor(e.target.value)}
            className="w-10 h-10 rounded cursor-pointer border border-gray-300 dark:border-gray-600"
          />
        </div>
      </div>

      {/* save and uplode  */}
      <button
        onClick={saveNote}
        className={`w-full py-3.5 rounded-lg text-white font-semibold text-lg transition
                    ${isEditing ? 'bg-green-600 hover:bg-green-700' : 'bg-indigo-600 hover:bg-indigo-700'}`}
      >
        {isEditing ? 'Note uplode' : 'Note save'}
      </button>
    </div>
  );
}