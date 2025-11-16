'use client'

import { useState } from 'react'
import { ShoppingCart, Plus, Minus, CreditCard, Check, ArrowLeft, Package, Star, Filter, Search } from 'lucide-react'
import Link from 'next/link'

// 利用可能な製品
const produtos = [
  {
    id: 1,
    nome: 'プレミアムプラン',
    descricao: 'リッチプロの全機能へのフルアクセス',
    preco: 49.90,
    categoria: 'サブスクリプション',
    imagem: '💎',
    recursos: ['無制限のインサイト', '優先サポート', '高度なレポート', '統合API']
  },
  {
    id: 2,
    nome: '財務コンサルティング',
    descricao: '認定ファイナンシャルアドバイザーとの1時間セッション',
    preco: 199.00,
    categoria: 'サービス',
    imagem: '👨‍💼',
    recursos: ['パーソナライズされた分析', 'アクションプラン', '30日間のフォローアップ', '限定資料']
  },
  {
    id: 3,
    nome: '投資コース',
    descricao: 'ゼロから投資を学ぶ完全コース',
    preco: 297.00,
    categoria: '教育',
    imagem: '📚',
    recursos: ['20時間のコンテンツ', '修了証明書', '限定グループ', '生涯アップデート']
  },
  {
    id: 4,
    nome: 'ファミリープラン',
    descricao: 'フルアクセス可能な最大5ユーザー',
    preco: 89.90,
    categoria: 'サブスクリプション',
    imagem: '👨‍👩‍👧‍👦',
    recursos: ['5アカウント', '共有ダッシュボード', '家族の目標', 'ペアレンタルコントロール']
  },
  {
    id: 5,
    nome: 'ポートフォリオ分析',
    descricao: '投資ポートフォリオの完全レポート',
    preco: 149.00,
    categoria: 'サービス',
    imagem: '📊',
    recursos: ['詳細な分析', '推奨事項', 'PDFレポート', '四半期レビュー']
  },
  {
    id: 6,
    nome: 'ビジネスプラン',
    descricao: '企業財務管理の完全ソリューション',
    preco: 499.00,
    categoria: 'サブスクリプション',
    imagem: '🏢',
    recursos: ['無制限ユーザー', 'マルチ企業', '専用API', '24時間365日サポート']
  }
]

export default function ProdutosPage() {
  const [carrinho, setCarrinho] = useState<Array<{id: number, quantidade: number}>>([])]
  const [etapaCheckout, setEtapaCheckout] = useState<'produtos' | 'carrinho' | 'pagamento' | 'confirmacao'>('produtos')
  const [filtroCategoria, setFiltroCategoria] = useState<string>('すべて')
  const [busca, setBusca] = useState('')

  // 支払いフォームデータ
  const [dadosPagamento, setDadosPagamento] = useState({
    nome: '',
    email: '',
    cpf: '',
    numeroCartao: '',
    validade: '',
    cvv: '',
    endereco: '',
    cidade: '',
    estado: '',
    cep: ''
  })

  const adicionarAoCarrinho = (produtoId: number) => {
    setCarrinho(prev => {
      const itemExistente = prev.find(item => item.id === produtoId)
      if (itemExistente) {
        return prev.map(item => 
          item.id === produtoId 
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        )
      }
      return [...prev, { id: produtoId, quantidade: 1 }]
    })
  }

  const removerDoCarrinho = (produtoId: number) => {
    setCarrinho(prev => {
      const itemExistente = prev.find(item => item.id === produtoId)
      if (itemExistente && itemExistente.quantidade > 1) {
        return prev.map(item => 
          item.id === produtoId 
            ? { ...item, quantidade: item.quantidade - 1 }
            : item
        )
      }
      return prev.filter(item => item.id !== produtoId)
    })
  }

  const calcularTotal = () => {
    return carrinho.reduce((total, item) => {
      const produto = produtos.find(p => p.id === item.id)
      return total + (produto?.preco || 0) * item.quantidade
    }, 0)
  }

  const finalizarCompra = () => {
    // ここで実際の決済ゲートウェイと統合します
    console.log('購入を完了:', { carrinho, dadosPagamento, total: calcularTotal() })
    setEtapaCheckout('confirmacao')
  }

  const categorias = ['すべて', ...Array.from(new Set(produtos.map(p => p.categoria)))]

  const produtosFiltrados = produtos.filter(produto => {
    const matchCategoria = filtroCategoria === 'すべて' || produto.categoria === filtroCategoria
    const matchBusca = produto.nome.toLowerCase().includes(busca.toLowerCase()) || 
                       produto.descricao.toLowerCase().includes(busca.toLowerCase())
    return matchCategoria && matchBusca
  })

  // 製品リストをレンダリング
  const renderProdutos = () => (
    <div className="space-y-6">
      {/* ヘッダー */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold">製品とサービス</h1>
          <p className="text-gray-400">あなたのニーズに最適なプランを選択してください</p>
        </div>
        <button
          onClick={() => setEtapaCheckout('carrinho')}
          className="relative bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2"
        >
          <ShoppingCart className="w-5 h-5" />
          <span>カート</span>
          {carrinho.length > 0 && (
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-xs font-bold">
              {carrinho.reduce((total, item) => total + item.quantidade, 0)}
            </div>
          )}
        </button>
      </div>

      {/* フィルター */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="製品を検索..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="w-full bg-[#1A1A1A] border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <select
            value={filtroCategoria}
            onChange={(e) => setFiltroCategoria(e.target.value)}
            className="bg-[#1A1A1A] border border-gray-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
          >
            {categorias.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* 製品グリッド */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {produtosFiltrados.map(produto => {
          const itemCarrinho = carrinho.find(item => item.id === produto.id)
          const quantidadeNoCarrinho = itemCarrinho?.quantidade || 0

          return (
            <div key={produto.id} className="bg-gradient-to-br from-[#1A1A1A] to-[#2A2A2A] border border-gray-800/50 rounded-2xl p-6 hover:border-blue-500/30 transition-all duration-300">
              <div className="text-center mb-4">
                <div className="text-6xl mb-4">{produto.imagem}</div>
                <span className="text-xs px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full">
                  {produto.categoria}
                </span>
              </div>

              <h3 className="text-xl font-bold mb-2">{produto.nome}</h3>
              <p className="text-gray-400 text-sm mb-4">{produto.descricao}</p>

              <div className="space-y-2 mb-4">
                {produto.recursos.map((recurso, index) => (
                  <div key={index} className="flex items-center text-sm text-gray-300">
                    <Check className="w-4 h-4 text-blue-400 mr-2 flex-shrink-0" />
                    <span>{recurso}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                <div>
                  <p className="text-2xl font-bold text-blue-400">
                    ¥ {(produto.preco * 100).toFixed(0)}
                  </p>
                  <p className="text-xs text-gray-400">月額</p>
                </div>

                {quantidadeNoCarrinho > 0 ? (
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => removerDoCarrinho(produto.id)}
                      className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-bold text-lg px-3">{quantidadeNoCarrinho}</span>
                    <button
                      onClick={() => adicionarAoCarrinho(produto.id)}
                      className="p-2 bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => adicionarAoCarrinho(produto.id)}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>追加</span>
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )

  // カートをレンダリング
  const renderCarrinho = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">カート</h1>
          <p className="text-gray-400">カート内に{carrinho.length}個の商品</p>
        </div>
        <button
          onClick={() => setEtapaCheckout('produtos')}
          className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>買い物を続ける</span>
        </button>
      </div>

      {carrinho.length === 0 ? (
        <div className="bg-gradient-to-br from-[#1A1A1A] to-[#2A2A2A] border border-gray-800/50 rounded-2xl p-12 text-center">
          <ShoppingCart className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2">カートは空です</h3>
          <p className="text-gray-400 mb-6">続けるには製品を追加してください</p>
          <button
            onClick={() => setEtapaCheckout('produtos')}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-6 py-3 rounded-lg font-medium transition-all duration-300"
          >
            製品を見る
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* カート内の商品 */}
          <div className="lg:col-span-2 space-y-4">
            {carrinho.map(item => {
              const produto = produtos.find(p => p.id === item.id)
              if (!produto) return null

              return (
                <div key={item.id} className="bg-gradient-to-br from-[#1A1A1A] to-[#2A2A2A] border border-gray-800/50 rounded-2xl p-6">
                  <div className="flex items-center space-x-4">
                    <div className="text-4xl">{produto.imagem}</div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg">{produto.nome}</h3>
                      <p className="text-sm text-gray-400">{produto.descricao}</p>
                      <p className="text-blue-400 font-semibold mt-2">
                        ¥ {(produto.preco * 100).toFixed(0)} / 月
                      </p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => removerDoCarrinho(produto.id)}
                        className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-bold text-xl px-3">{item.quantidade}</span>
                      <button
                        onClick={() => adicionarAoCarrinho(produto.id)}
                        className="p-2 bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-xl text-purple-400">
                        ¥ {(produto.preco * item.quantidade * 100).toFixed(0)}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* 注文概要 */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-[#1A1A1A] to-[#2A2A2A] border border-gray-800/50 rounded-2xl p-6 sticky top-24">
              <h3 className="text-xl font-bold mb-6">注文概要</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-400">
                  <span>小計</span>
                  <span>¥ {(calcularTotal() * 100).toFixed(0)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>割引</span>
                  <span className="text-purple-400">- ¥ 0</span>
                </div>
                <div className="border-t border-gray-700 pt-3">
                  <div className="flex justify-between text-xl font-bold">
                    <span>合計</span>
                    <span className="text-blue-400">¥ {(calcularTotal() * 100).toFixed(0)}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">月額請求</p>
                </div>
              </div>

              <button
                onClick={() => setEtapaCheckout('pagamento')}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-6 py-4 rounded-lg font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <CreditCard className="w-5 h-5" />
                <span>購入を完了</span>
              </button>

              <div className="mt-4 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                <p className="text-xs text-blue-400 text-center">
                  🔒 100%安全で暗号化された支払い
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )

  // 支払いフォームをレンダリング
  const renderPagamento = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">お支払い</h1>
          <p className="text-gray-400">購入を完了するためにデータを入力してください</p>
        </div>
        <button
          onClick={() => setEtapaCheckout('carrinho')}
          className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>カートに戻る</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* フォーム */}
        <div className="lg:col-span-2 space-y-6">
          {/* 個人情報 */}
          <div className="bg-gradient-to-br from-[#1A1A1A] to-[#2A2A2A] border border-gray-800/50 rounded-2xl p-6">
            <h3 className="text-xl font-bold mb-6">個人情報</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">氏名</label>
                <input
                  type="text"
                  value={dadosPagamento.nome}
                  onChange={(e) => setDadosPagamento({...dadosPagamento, nome: e.target.value})}
                  className="w-full bg-[#0D0D0D]/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  placeholder="山田太郎"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">メールアドレス</label>
                <input
                  type="email"
                  value={dadosPagamento.email}
                  onChange={(e) => setDadosPagamento({...dadosPagamento, email: e.target.value})}
                  className="w-full bg-[#0D0D0D]/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  placeholder="yamada@email.com"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-400 mb-2">電話番号</label>
                <input
                  type="text"
                  value={dadosPagamento.cpf}
                  onChange={(e) => setDadosPagamento({...dadosPagamento, cpf: e.target.value})}
                  className="w-full bg-[#0D0D0D]/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  placeholder="090-0000-0000"
                />
              </div>
            </div>
          </div>

          {/* カード情報 */}
          <div className="bg-gradient-to-br from-[#1A1A1A] to-[#2A2A2A] border border-gray-800/50 rounded-2xl p-6">
            <h3 className="text-xl font-bold mb-6">カード情報</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">カード番号</label>
                <input
                  type="text"
                  value={dadosPagamento.numeroCartao}
                  onChange={(e) => setDadosPagamento({...dadosPagamento, numeroCartao: e.target.value})}
                  className="w-full bg-[#0D0D0D]/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  placeholder="0000 0000 0000 0000"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">有効期限</label>
                  <input
                    type="text"
                    value={dadosPagamento.validade}
                    onChange={(e) => setDadosPagamento({...dadosPagamento, validade: e.target.value})}
                    className="w-full bg-[#0D0D0D]/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                    placeholder="MM/YY"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">CVV</label>
                  <input
                    type="text"
                    value={dadosPagamento.cvv}
                    onChange={(e) => setDadosPagamento({...dadosPagamento, cvv: e.target.value})}
                    className="w-full bg-[#0D0D0D]/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                    placeholder="000"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 住所 */}
          <div className="bg-gradient-to-br from-[#1A1A1A] to-[#2A2A2A] border border-gray-800/50 rounded-2xl p-6">
            <h3 className="text-xl font-bold mb-6">請求先住所</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-400 mb-2">住所</label>
                <input
                  type="text"
                  value={dadosPagamento.endereco}
                  onChange={(e) => setDadosPagamento({...dadosPagamento, endereco: e.target.value})}
                  className="w-full bg-[#0D0D0D]/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  placeholder="番地、建物名など"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">市区町村</label>
                <input
                  type="text"
                  value={dadosPagamento.cidade}
                  onChange={(e) => setDadosPagamento({...dadosPagamento, cidade: e.target.value})}
                  className="w-full bg-[#0D0D0D]/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  placeholder="東京都"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">都道府県</label>
                <input
                  type="text"
                  value={dadosPagamento.estado}
                  onChange={(e) => setDadosPagamento({...dadosPagamento, estado: e.target.value})}
                  className="w-full bg-[#0D0D0D]/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  placeholder="東京"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-400 mb-2">郵便番号</label>
                <input
                  type="text"
                  value={dadosPagamento.cep}
                  onChange={(e) => setDadosPagamento({...dadosPagamento, cep: e.target.value})}
                  className="w-full bg-[#0D0D0D]/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  placeholder="000-0000"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 注文概要 */}
        <div className="lg:col-span-1">
          <div className="bg-gradient-to-br from-[#1A1A1A] to-[#2A2A2A] border border-gray-800/50 rounded-2xl p-6 sticky top-24">
            <h3 className="text-xl font-bold mb-6">注文概要</h3>
            
            <div className="space-y-3 mb-6">
              {carrinho.map(item => {
                const produto = produtos.find(p => p.id === item.id)
                if (!produto) return null
                return (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-400">
                      {produto.nome} x{item.quantidade}
                    </span>
                    <span className="font-semibold">
                      ¥ {(produto.preco * item.quantidade * 100).toFixed(0)}
                    </span>
                  </div>
                )
              })}
              
              <div className="border-t border-gray-700 pt-3 mt-3">
                <div className="flex justify-between text-xl font-bold">
                  <span>合計</span>
                  <span className="text-blue-400">¥ {(calcularTotal() * 100).toFixed(0)}</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">月額請求</p>
              </div>
            </div>

            <button
              onClick={finalizarCompra}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-6 py-4 rounded-lg font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <Check className="w-5 h-5" />
              <span>支払いを確認</span>
            </button>

            <div className="mt-4 space-y-2">
              <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                <p className="text-xs text-blue-400 text-center">
                  🔒 安全で暗号化された取引
                </p>
              </div>
              <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-lg">
                <p className="text-xs text-purple-400 text-center">
                  ✓ いつでもキャンセル可能、違約金なし
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  // 確認をレンダリング
  const renderConfirmacao = () => (
    <div className="max-w-2xl mx-auto">
      <div className="bg-gradient-to-br from-[#1A1A1A] to-[#2A2A2A] border border-gray-800/50 rounded-2xl p-12 text-center">
        <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check className="w-10 h-10 text-white" />
        </div>
        
        <h1 className="text-3xl font-bold mb-4">お支払いが確認されました！</h1>
        <p className="text-gray-400 mb-8">
          ご購入が正常に処理されました。まもなく確認メールが届きます。
        </p>

        <div className="bg-[#0D0D0D]/50 rounded-xl p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-400">注文番号</span>
            <span className="font-bold">#FH{Math.floor(Math.random() * 100000)}</span>
          </div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-400">お支払い金額</span>
            <span className="font-bold text-blue-400">¥ {(calcularTotal() * 100).toFixed(0)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400">日付</span>
            <span className="font-bold">{new Date().toLocaleDateString('ja-JP')}</span>
          </div>
        </div>

        <div className="space-y-3">
          <Link href="/produtos">
            <button
              onClick={() => {
                setCarrinho([])
                setEtapaCheckout('produtos')
              }}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-6 py-4 rounded-lg font-bold transition-all duration-300"
            >
              製品に戻る
            </button>
          </Link>
          
          <Link href="/">
            <button className="w-full bg-gray-700 hover:bg-gray-600 px-6 py-4 rounded-lg font-medium transition-all duration-300">
              ダッシュボードへ
            </button>
          </Link>
        </div>

        <div className="mt-8 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
          <p className="text-sm text-blue-400">
            📧 購入の詳細を{dadosPagamento.email || 'あなたのメール'}に送信しました
          </p>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white">
      {/* ヘッダー */}
      <header className="border-b border-gray-800/50 bg-[#1A1A1A]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Package className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold">リッチプロ - ストア</h1>
            </Link>
            
            {/* ステップインジケーター */}
            <div className="hidden md:flex items-center space-x-2 text-sm">
              <div className={`px-3 py-1 rounded-full ${etapaCheckout === 'produtos' ? 'bg-blue-500 text-white' : 'bg-gray-700 text-gray-400'}`}>
                1. 製品
              </div>
              <div className="w-8 h-px bg-gray-700"></div>
              <div className={`px-3 py-1 rounded-full ${etapaCheckout === 'carrinho' ? 'bg-blue-500 text-white' : 'bg-gray-700 text-gray-400'}`}>
                2. カート
              </div>
              <div className="w-8 h-px bg-gray-700"></div>
              <div className={`px-3 py-1 rounded-full ${etapaCheckout === 'pagamento' ? 'bg-blue-500 text-white' : 'bg-gray-700 text-gray-400'}`}>
                3. お支払い
              </div>
              <div className="w-8 h-px bg-gray-700"></div>
              <div className={`px-3 py-1 rounded-full ${etapaCheckout === 'confirmacao' ? 'bg-blue-500 text-white' : 'bg-gray-700 text-gray-400'}`}>
                4. 確認
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {etapaCheckout === 'produtos' && renderProdutos()}
        {etapaCheckout === 'carrinho' && renderCarrinho()}
        {etapaCheckout === 'pagamento' && renderPagamento()}
        {etapaCheckout === 'confirmacao' && renderConfirmacao()}
      </main>
    </div>
  )
}
