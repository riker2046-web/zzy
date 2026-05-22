// ============================================
// 汇率计算功能
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const currencyCards = document.querySelectorAll('.currency-card');
    
    currencyCards.forEach(card => {
        const rateInput = card.querySelector('.rate-input');
        const amountInput = card.querySelector('.amount-input');
        const resultBox = card.querySelector('.result-box');
        
        // 获取目标货币名称
        const resultText = resultBox.textContent;
        const currencyName = resultText.substring(resultText.indexOf(' ') + 1);
        
        // 计算函数
        function calculate() {
            const rate = parseFloat(rateInput.value) || 0;
            const amount = parseFloat(amountInput.value) || 0;
            const result = (rate * amount).toFixed(2);
            resultBox.textContent = result + ' ' + currencyName;
        }
        
        // 添加事件监听
        rateInput.addEventListener('input', calculate);
        amountInput.addEventListener('input', calculate);
    });
});

// ============================================
// 证件图片点击事件
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const docBoxes = document.querySelectorAll('.doc-image-box');
    
    docBoxes.forEach(box => {
        box.addEventListener('click', function() {
            const label = this.querySelector('.doc-label').textContent;
            alert(`查看${label}图片`);
        });
    });
});

// ============================================
// 会员搜索功能
// ============================================
function searchMember() {
    const searchInput = document.getElementById('memberSearch');
    const searchValue = searchInput.value.trim();
    
    if (searchValue) {
        // 模拟搜索请求
        alert(`正在搜索会员: ${searchValue}`);
        
        // 模拟搜索结果
        const mockMemberData = {
            memberId: 'VIP-2024-00156',
            name: '张三',
            phone: '13800138000',
            registerDate: '2024年01月15日 10:30',
            status: 'approved'
        };
        
        // 更新页面显示的客户信息
        updateCustomerInfo(mockMemberData);
    } else {
        alert('请输入会员码进行搜索');
    }
}

// 更新客户信息显示
function updateCustomerInfo(data) {
    // 更新会员号码
    const memberIdElement = document.querySelector('.customer-info .info-item:nth-child(1) .info-value');
    if (memberIdElement) memberIdElement.textContent = data.memberId;
    
    // 更新客户姓名
    const nameElement = document.querySelector('.customer-info .info-item:nth-child(2) .info-value');
    if (nameElement) nameElement.textContent = data.name;
    
    // 更新联系电话
    const phoneElement = document.querySelector('.customer-info .info-item:nth-child(3) .info-value');
    if (phoneElement) phoneElement.textContent = data.phone;
    
    // 更新注册日期
    const dateElement = document.querySelector('.customer-info .info-item:nth-child(4) .info-value');
    if (dateElement) dateElement.textContent = data.registerDate;
    
    // 更新头像首字母
    const photoElement = document.querySelector('.customer-photo');
    if (photoElement && data.name) {
        photoElement.textContent = data.name.charAt(0);
    }
}

// ============================================
// 新会员注册功能
// ============================================
function showRegisterModal() {
    const modal = document.getElementById('registerModal');
    if (modal) {
        modal.classList.add('show');
    }
}

function closeRegisterModal() {
    const modal = document.getElementById('registerModal');
    if (modal) {
        modal.classList.remove('show');
        // 重置表单
        const form = document.getElementById('registerForm');
        if (form) form.reset();
    }
}

// 注册表单提交处理
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registerForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 获取表单数据
            const formData = new FormData(form);
            const customerData = {
                name: formData.get('name'),
                phone: formData.get('phone'),
                idCard: formData.get('idCard'),
                address: formData.get('address')
            };
            
            // 模拟注册请求
            alert(`会员注册成功!\n姓名: ${customerData.name}\n电话: ${customerData.phone}`);
            
            // 关闭弹窗
            closeRegisterModal();
        });
    }
});

// ============================================
// 小票打印功能
// ============================================
// 当前选中的兑换信息
let currentExchangeInfo = {};

function showReceipt(fromCurrency, toCurrency, toCurrencyEn, resultBox) {
    const modal = document.getElementById('receiptModal');
    const receiptContent = document.getElementById('receiptContent');
    
    if (!modal || !receiptContent) return;
    
    // 获取兑换信息
    const resultText = resultBox.textContent;
    const [amount, _] = resultText.split(' ');
    const card = resultBox.parentElement;
    const rateInput = card.querySelector('.rate-input');
    const amountInput = card.querySelector('.amount-input');
    const rate = rateInput ? rateInput.value : '0';
    const sourceAmount = amountInput ? (amountInput.value || '0') : '0';
    
    // 保存当前兑换信息用于打印
    currentExchangeInfo = {
        fromCurrency,
        toCurrency,
        toCurrencyEn,
        rate,
        sourceAmount,
        targetAmount: amount
    };
    
    // 获取当前时间
    const now = new Date();
    const dateStr = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`;
    const timeStr = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    const receiptNo = 'R' + Date.now();
    
    // 生成小票内容
    receiptContent.innerHTML = `
        <div class="receipt-header">
            <h3>货币兑换凭证</h3>
            <p>Currency Exchange Receipt</p>
        </div>
        
        <div class="receipt-body">
            <div class="receipt-row">
                <span class="label">交易编号:</span>
                <span class="value">${receiptNo}</span>
            </div>
            <div class="receipt-row">
                <span class="label">交易日期:</span>
                <span class="value">${dateStr}</span>
            </div>
            <div class="receipt-row">
                <span class="label">交易时间:</span>
                <span class="value">${timeStr}</span>
            </div>
            <div class="receipt-row">
                <span class="label">会员号码:</span>
                <span class="value">VIP-2024-00156</span>
            </div>
            <div class="receipt-row">
                <span class="label">客户姓名:</span>
                <span class="value">张三</span>
            </div>
        </div>
        
        <div class="receipt-exchange">
            <div class="title">${fromCurrency} → ${toCurrency}</div>
            <div class="receipt-row">
                <span class="label">兑换金额:</span>
                <span class="value">${sourceAmount} ${fromCurrency}</span>
            </div>
            <div class="receipt-row">
                <span class="label">汇率:</span>
                <span class="value">1 ${fromCurrency} = ${rate} ${toCurrency}</span>
            </div>
            <div class="receipt-row">
                <span class="label">兑换结果:</span>
                <span class="value">${amount} ${toCurrency}</span>
            </div>
        </div>
        
        <div class="receipt-total">
            <div class="receipt-row amount">
                <span class="label">实付金额:</span>
                <span class="value">${amount} ${toCurrency}</span>
            </div>
        </div>
        
        <div class="receipt-footer">
            <p>感谢您的使用！</p>
            <p>Thank you for your business!</p>
            <p style="margin-top: 8px;">客服热线: 400-888-8888</p>
            <p style="margin-top: 4px;">www.exchange.com</p>
        </div>
    `;
    
    // 显示弹窗
    modal.classList.add('show');
}

function closeReceipt() {
    const modal = document.getElementById('receiptModal');
    if (modal) {
        modal.classList.remove('show');
    }
}

function printReceipt() {
    const receiptContent = document.getElementById('receiptContent');
    if (!receiptContent) return;
    
    // 创建打印窗口
    const printWindow = window.open('', '_blank');
    
    // 写入打印内容
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>打印兑换凭证</title>
            <style>
                body {
                    font-family: 'Courier New', Courier, monospace;
                    font-size: 12px;
                    line-height: 1.6;
                    padding: 10px;
                    width: 80mm;
                    margin: 0 auto;
                }
                .receipt-header {
                    text-align: center;
                    margin-bottom: 12px;
                    padding-bottom: 10px;
                    border-bottom: 1px dashed #ccc;
                }
                .receipt-header h3 {
                    font-size: 14px;
                    margin-bottom: 3px;
                }
                .receipt-header p {
                    font-size: 10px;
                    color: #666;
                }
                .receipt-row {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 4px;
                }
                .receipt-row .label {
                    color: #666;
                }
                .receipt-row .value {
                    font-weight: bold;
                }
                .receipt-exchange {
                    border-top: 1px dashed #ccc;
                    padding-top: 10px;
                    margin-top: 10px;
                }
                .receipt-exchange .title {
                    font-weight: bold;
                    text-align: center;
                    margin-bottom: 8px;
                }
                .receipt-total {
                    border-top: 2px solid #333;
                    padding-top: 10px;
                    margin-top: 10px;
                }
                .receipt-total .amount {
                    font-size: 16px;
                    font-weight: bold;
                }
                .receipt-footer {
                    text-align: center;
                    margin-top: 15px;
                    padding-top: 10px;
                    border-top: 1px dashed #ccc;
                    font-size: 10px;
                    color: #888;
                }
                @media print {
                    body {
                        width: 80mm;
                    }
                }
            </style>
        </head>
        <body>
            ${receiptContent.innerHTML}
        </body>
        </html>
    `);
    
    // 关闭文档流
    printWindow.document.close();
    
    // 等待加载完成后触发打印
    printWindow.onload = function() {
        printWindow.print();
        // 打印后关闭窗口
        printWindow.close();
    };
    
    // 关闭小票弹窗
    closeReceipt();
}

// ============================================
// 弹窗点击外部关闭功能
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // 为所有弹窗添加点击外部关闭功能
    const overlays = document.querySelectorAll('.modal-overlay');
    
    overlays.forEach(overlay => {
        overlay.addEventListener('click', function(e) {
            // 如果点击的是遮罩层本身（不是内容区域）
            if (e.target === this) {
                this.classList.remove('show');
            }
        });
    });
});

// ============================================
// 键盘事件处理
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // ESC键关闭弹窗
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const openModals = document.querySelectorAll('.modal-overlay.show');
            openModals.forEach(modal => {
                modal.classList.remove('show');
            });
        }
    });
});