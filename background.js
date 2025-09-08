// 为每个标签页维护独立的域名集合
let tabDomainMap = new Map(); // tabId -> Set of domains
let currentTabId = null;

// 监听标签页激活事件
chrome.tabs.onActivated.addListener(activeInfo => {
  currentTabId = activeInfo.tabId;
  // 确保当前标签页有对应的域名集合
  if (!tabDomainMap.has(currentTabId)) {
    tabDomainMap.set(currentTabId, new Set());
  }
});

// 监听标签页更新事件
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'loading' && tab.active) {
    currentTabId = tabId;
    // 确保当前标签页有对应的域名集合
    if (!tabDomainMap.has(currentTabId)) {
      tabDomainMap.set(currentTabId, new Set());
    }
  }
});

// 监听标签页关闭事件，清理对应的域名记录
chrome.tabs.onRemoved.addListener(tabId => {
  tabDomainMap.delete(tabId);
});

// 监听网页导航事件，捕获主页面域名
chrome.webNavigation.onCompleted.addListener(details => {
  // 只监控有效的标签页
  if (details.tabId >= 0 && details.frameId === 0) {
    try {
      const url = new URL(details.url);
      const domain = url.hostname;
      
      // 只记录有效的域名（排除IP地址和本地地址）
      if (domain && !isIpAddress(domain) && domain !== 'localhost') {
        // 确保标签页有对应的域名集合
        if (!tabDomainMap.has(details.tabId)) {
          tabDomainMap.set(details.tabId, new Set());
        }
        
        // 添加域名到对应标签页的集合中
        tabDomainMap.get(details.tabId).add(domain);
        
        // 如果是当前活动标签页，更新popup页面显示
        if (details.tabId === currentTabId) {
          updatePopup();
        }
      }
    } catch (e) {
      // 无效的URL，忽略
    }
  }
});

// 监听所有网络请求，捕获页面内所有请求的域名
chrome.webRequest.onCompleted.addListener(
  function(details) {
    // 只监控有效的标签页
    if (details.tabId >= 0) {
      try {
        const url = new URL(details.url);
        const domain = url.hostname;
        
        // 只记录有效的域名（排除IP地址和本地地址）
        if (domain && !isIpAddress(domain) && domain !== 'localhost') {
          // 确保标签页有对应的域名集合
          if (!tabDomainMap.has(details.tabId)) {
            tabDomainMap.set(details.tabId, new Set());
          }
          
          // 添加域名到对应标签页的集合中
          tabDomainMap.get(details.tabId).add(domain);
          
          // 如果是当前活动标签页，更新popup页面显示
          if (details.tabId === currentTabId) {
            updatePopup();
          }
        }
      } catch (e) {
        // 无效的URL，忽略
      }
    }
  },
  {urls: ["<all_urls>"]}
);

// 判断是否为IP地址
function isIpAddress(hostname) {
  const ipv4Pattern = /^(\d{1,3}\.){3}\d{1,3}$/;
  const ipv6Pattern = /^[0-9a-fA-F:]+$/;
  return ipv4Pattern.test(hostname) || ipv6Pattern.test(hostname);
}

// 更新popup页面显示
function updatePopup() {
  const domains = currentTabId && tabDomainMap.has(currentTabId) ? 
    Array.from(tabDomainMap.get(currentTabId)) : [];
  
  chrome.runtime.sendMessage({
    action: "updateDomainList",
    domains: domains
  });
}

// 监听来自popup的消息
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "getDomains") {
    const domains = currentTabId && tabDomainMap.has(currentTabId) ? 
      Array.from(tabDomainMap.get(currentTabId)) : [];
    sendResponse({ domains: domains });
  } else if (message.action === "clearDomains") {
    if (currentTabId && tabDomainMap.has(currentTabId)) {
      tabDomainMap.get(currentTabId).clear();
      updatePopup();
    }
    sendResponse({ success: true });
  } else if (message.action === "exportDomains") {
    const domains = currentTabId && tabDomainMap.has(currentTabId) ? 
      Array.from(tabDomainMap.get(currentTabId)) : [];
    const exportText = domains.join('\n');
    sendResponse({ exportText: exportText });
  } else if (message.action === "getCurrentTabId") {
    sendResponse({ tabId: currentTabId });
  }
});