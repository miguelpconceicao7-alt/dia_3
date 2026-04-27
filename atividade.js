const SUPABASE_URL = 'https://baefabktabhkundairnd.supabase.co';
const SUPABASE_KEY = 'sb_publishable_EzBrIPZQrmejh3RYJoMnIw_JOmdj7cJ';

const HEADERS = {
    'apikey': SUPABASE_KEY,
    'Authorization': `Bearer ${SUPABASE_KEY}`,
    'Content-Type': 'application/json'
};

async function cadastrarVeiculo(placa, modelo) {
    try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/veiculos`, {
            method: 'POST',
            headers: { ...HEADERS, 'Prefer': 'return=representation' },
            body: JSON.stringify({ placa, modelo })
        });

        if (!res.ok) {
            const erro = await res.json();
            console.error('Erro ao cadastrar veículo:', erro);
            return null;
        }

        const data = await res.json();
        console.log(' Veículo cadastrado:', data[0]);
        return data[0];
    } catch (error) {
        console.error(' Erro:', error.message);
        return null;
    }
}

async function listarVeiculos() {
    try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/veiculos?select=*`, { headers: HEADERS });
        const data = await res.json();
        console.log(' Veículos:', data);
        return data;
    } catch (error) {
        console.error(' Erro:', error.message);
        return [];
    }
}

async function cadastrarMotorista(nome, cnh) {
    try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/motoristas`, {
            method: 'POST',
            headers: { ...HEADERS, 'Prefer': 'return=representation' },
            body: JSON.stringify({ nome, cnh })
        });

        if (!res.ok) {
            const erro = await res.json();
            console.error('Erro ao cadastrar motorista:', erro);
            return null;
        }

        const data = await res.json();
        console.log(' Motorista cadastrado:', data[0]);
        return data[0];
    } catch (error) {
        console.error(' Erro:', error.message);
        return null;
    }
}

async function listarMotoristas() {
    try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/motoristas?select=*`, { headers: HEADERS });
        const data = await res.json();
        console.log(' Motoristas:', data);
        return data;
    } catch (error) {
        console.error(' Erro:', error.message);
        return [];
    }
}

async function criarEntrega(motoristaId, veiculoId, destino) {
    if (!motoristaId || !veiculoId || !destino) {
        console.error('Motorista ID, Veículo ID e destino são obrigatórios');
        return null;
    }

    try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/entregas`, {
            method: 'POST',
            headers: { ...HEADERS, 'Prefer': 'return=representation' },
            body: JSON.stringify({
                motorista_id: motoristaId,
                veiculo_id: veiculoId,
                destino: destino,
                status: 'pendente'
            })
        });

        if (!res.ok) {
            const erro = await res.json();
            console.error('Erro ao criar entrega:', erro);
            return null;
        }

        const data = await res.json();
        console.log(' Entrega criada:', data[0]);
        return data[0];
    } catch (error) {
        console.error(' Erro:', error.message);
        return null;
    }
}

async function listarEntregas(status = null) {
    try {
        let url = `${SUPABASE_URL}/rest/v1/entregas?select=*`;
        if (status) url += `&status=eq.${status}`;
        
        const res = await fetch(url, { headers: HEADERS });
        
        if (!res.ok) {
            const erro = await res.json();
            console.error('Erro ao listar entregas:', erro);
            return [];
        }

        const data = await res.json();
        console.log(` Entregas${status ? ` (${status})` : ''}:`, data);
        return data;
    } catch (error) {
        console.error(' Erro:', error.message);
        return [];
    }
}

async function atualizarStatus(entregaId, novoStatus) {
    if (!entregaId) {
        console.error(' ID da entrega é obrigatório');
        return null;
    }

    try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/entregas?id=eq.${entregaId}`, {
            method: 'PATCH',
            headers: { ...HEADERS, 'Prefer': 'return=representation' },
            body: JSON.stringify({ status: novoStatus })
        });

        if (!res.ok) {
            const erro = await res.json();
            console.error('Erro ao atualizar status:', erro);
            return null;
        }

        const data = await res.json();
        console.log(` Status atualizado para "${novoStatus}":`, data[0]);
        return data[0];
    } catch (error) {
        console.error(' Erro:', error.message);
        return null;
    }
}


async function deletarEntrega(entregaId) {
    if (!entregaId) {
        console.error(' ID da entrega é obrigatório');
        return false;
    }

    try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/entregas?id=eq.${entregaId}`, {
            method: 'DELETE',
            headers: HEADERS
        });

        if (!res.ok) {
            const erro = await res.json();
            console.error('Erro ao deletar entrega:', erro);
            return false;
        }

        console.log(`Entrega ${entregaId} deletada`);
        return true;
    } catch (error) {
        console.error(' Erro:', error.message);
        return false;
    }
}

async function getPrimeiroVeiculo() {
    const veiculos = await listarVeiculos();
    if (veiculos.length > 0) {
        console.log(` Usando veículo existente: ${veiculos[0].placa}`);
        return veiculos[0];
    }
    return null;
}

async function getPrimeiroMotorista() {
    const motoristas = await listarMotoristas();
    if (motoristas.length > 0) {
        console.log(`Usando motorista existente: ${motoristas[0].nome}`);
        return motoristas[0];
    }
    return null;
}

async function testar() {

    let veiculo = await getPrimeiroVeiculo();
    if (!veiculo) {
        console.log(' Nenhum veículo encontrado. Cadastrando novo...');
        veiculo = await cadastrarVeiculo('XYZ-9090', 'Fiorino');
        if (!veiculo) {
            console.error(' Falha ao obter/cadastrar veículo. Abortando...');
            return;
        }
    }

    let motorista = await getPrimeiroMotorista();
    if (!motorista) {
        console.log(' Nenhum motorista encontrado. Cadastrando novo...');
        motorista = await cadastrarMotorista('Carlos Souza', '987654321');
        if (!motorista) {
            console.error('Falha ao obter/cadastrar motorista. Abortando...');
            return;
        }
    }

    console.log('\n Criando nova entrega...');
    const entrega = await criarEntrega(motorista.id, veiculo.id, 'Av. Brasil, 500');
    if (!entrega) {
        console.error(' Falha ao criar entrega. Abortando...');
        return;
    }

    console.log('\n Listando todas as entregas...');
    await listarEntregas();

    console.log('\n Atualizando status para "em rota"...');
    await atualizarStatus(entrega.id, 'em rota');

    console.log('\n Listando apenas entregas "em rota"...');
    await listarEntregas('em rota');

    console.log('\n Atualizando status para "entregue"...');
    await atualizarStatus(entrega.id, 'entregue');

    console.log('\n Listando apenas entregas "entregues"...');
    await listarEntregas('entregue');

    console.log('\n Deletando a entrega...');
    await deletarEntrega(entrega.id);

    console.log('\n Lista final de entregas...');
    await listarEntregas();

}

testar();