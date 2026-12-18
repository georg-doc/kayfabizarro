import os,json,subprocess
root=os.path.abspath('tmpfig')
p=subprocess.Popen([os.environ.get('FIGCRAFT_CLI','./fc'),'mcp','--headless','--automation-read-root',root,'--automation-write-root',root],stdin=-1,stdout=-1,text=True)
def rpc(method,params={},id=1):
 msg=dict(jsonrpc="2.0",method=method,params=params)
 if id: msg['id']=id
 print(json.dumps(msg),file=p.stdin,flush=True)
 if id:return json.loads(p.stdout.readline())['result']
print(rpc('initialize',dict(protocolVersion='2025-03-26',capabilities={},clientInfo=dict(name='probe',version='1')))['serverInfo'])
rpc('notifications/initialized',{},0)
ts=rpc('tools/list',{},2)['tools']
def tool(name,**args):
 res=rpc('tools/call',dict(name=name,arguments=args),3)
 assert not res.get('isError'),str(res)[:220]
 return res['content'][0]['text']
print(len(ts),'tools')
tool('open_file',path=root+'/board.figcraft')
def read(i):return tool('get_node',id=i)
before=read(23)
assert 'bleibt stehen' in before
tool('run_command',command='text.set',params=dict(id=23,text='Probe'))
assert 'Probe' in read(23) and 'wandert mit' in read(6) and 'wandert mit' in read(31)
print('local override OK')
print(tool('undo'))
assert 'bleibt stehen' in read(23)
print('undo OK')
p.stdin.close()
p.wait(timeout=5)
