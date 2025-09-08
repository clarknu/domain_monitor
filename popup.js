// 获取DOM元素
const domainList = document.getElementById('domainList');
const copyAllBtn = document.getElementById('copyAllBtn');
const exportBtn = document.getElementById('exportBtn');
const clearBtn = document.getElementById('clearBtn');
const copyStatus = document.getElementById('copyStatus');
const exportStatus = document.getElementById('exportStatus');

// 页面加载时获取域名列表
document.addEventListener('DOMContentLoaded', () => {
  getDomainList();
});

// 监听来自background的消息
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "updateDomainList") {
    renderDomainList(message.domains);
  }
});

// 获取域名列表
function getDomainList() {
  chrome.runtime.sendMessage({action: "getDomains"}, (response) => {
    if (response && response.domains) {
      renderDomainList(response.domains);
    }
  });
}

// 渲染域名列表
function renderDomainList(domains) {
  if (domains.length === 0) {
    domainList.innerHTML = '<div class="empty-message">暂无监控到的域名</div>';
    return;
  }
  
  domainList.innerHTML = '';
  domains.forEach(domain => {
    const domainItem = document.createElement('div');
    domainItem.className = 'domain-item';
    domainItem.textContent = domain;
    domainList.appendChild(domainItem);
  });
}

// 批量复制功能
copyAllBtn.addEventListener('click', () => {
  chrome.runtime.sendMessage({action: "getDomains"}, (response) => {
    if (response && response.domains) {
      const domainsText = response.domains.join('\n');
      navigator.clipboard.writeText(domainsText).then(() => {
        showStatus(copyStatus, '已复制到剪贴板！');
        setTimeout(() => {
          copyStatus.textContent = '';
        }, 2000);
      }).catch(err => {
        showStatus(copyStatus, '复制失败：' + err);
      });
    }
  });
});

// 导出功能
exportBtn.addEventListener('click', () => {
  chrome.runtime.sendMessage({action: "exportDomains"}, (response) => {
    if (response && response.exportText !== undefined) {
      const blob = new Blob([response.exportText], {type: 'text/plain'});
      const url = URL.createObjectURL(blob);
      
      const a = document.createElement('a');
      a.href = url;
      a.download = 'domains.txt';
      document.body.appendChild(a);
      a.click();
      
      // 清理
      setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showStatus(exportStatus, '导出成功！');
        setTimeout(() => {
          exportStatus.textContent = '';
        }, 2000);
      }, 100);
    }
  });
});

// 清空列表功能
clearBtn.addEventListener('click', () => {
  if (confirm('确定要清空当前标签页的域名列表吗？')) {
    chrome.runtime.sendMessage({action: "clearDomains"}, (response) => {
      if (response && response.success) {
        domainList.innerHTML = '<div class="empty-message">暂无监控到的域名</div>';
      }
    });
  }
});

// 显示状态信息
function showStatus(element, message) {
  element.textContent = message;
  element.style.color = '#4CAF50';
}