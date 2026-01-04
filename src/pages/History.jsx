import { useState, useEffect } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Trash2, Download, Clock, AlertCircle } from 'lucide-react';
import { getQRHistory, deleteQRFromHistory, clearQRHistory } from '../utils/storage';

export function History() {
  const [history, setHistory] = useState([]);

  const loadHistory = () => {
    setHistory(getQRHistory());
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const handleDelete = (id) => {
    deleteQRFromHistory(id);
    loadHistory();
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all history?')) {
      clearQRHistory();
      loadHistory();
    }
  };

  const handleDownload = (id) => {
    const canvas = document.getElementById(`qr-${id}`);
    if (!(canvas instanceof HTMLCanvasElement)) return;

    const url = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `qr-code-${id}.png`;
    link.href = url;
    link.click();
  };

  const formatDate = (isoDate) => {
    const date = new Date(isoDate);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(date);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">QR Code History</h1>
            <p className="text-gray-600 dark:text-gray-400">
              {history.length} {history.length === 1 ? 'code' : 'codes'} generated
            </p>
          </div>

          {history.length > 0 && (
            <button
              onClick={handleClearAll}
              className="flex items-center space-x-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              <span>Clear All</span>
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="bg-white/80 dark:bg-gray-800/90 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 p-12 text-center transition-all hover:shadow-2xl">
            <AlertCircle className="w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">No QR Codes Yet</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Generate your first QR code to see it appear here
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {history.map((item) => (
              <div
                key={item.id}
                className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl shadow-lg hover:shadow-2xl transition-all p-6 group border border-gray-200/50 dark:border-gray-700/50 hover:scale-[1.02] hover:-translate-y-1"
              >
                <div className="flex flex-col items-center space-y-4">
                  <div className="p-4 bg-gradient-to-br from-gray-50 to-white dark:from-gray-700 dark:to-gray-600 rounded-xl shadow-inner border border-gray-200/30 dark:border-gray-600/30">
                    <QRCodeCanvas
                      id={`qr-${item.id}`}
                      value={item.value}
                      size={160}
                      level="H"
                      includeMargin={true}
                    />
                  </div>

                  <div className="w-full space-y-2">
                    <p className="text-sm text-gray-600 dark:text-gray-400 break-all line-clamp-2">
                      {item.value}
                    </p>

                    <div className="flex items-center text-xs text-gray-500 dark:text-gray-500">
                      <Clock className="w-3 h-3 mr-1" />
                      {formatDate(item.createdAt)}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 w-full">
                    <button
                      onClick={() => handleDownload(item.id)}
                      className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white text-sm font-medium rounded-xl transition-all shadow-md hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download</span>
                    </button>

                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-xl transition-all shadow-md hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98]"
                      aria-label="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
