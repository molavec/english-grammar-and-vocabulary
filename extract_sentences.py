import os
import re
import html

def extract_sentences_from_file(file_path):
    sentences = []
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
            
            # Pattern for span contents with semantic classes
            # Classes: subject|main-verb|complement|auxiliary|not|question-word|second-verb|tense-text
            class_pattern = r'class=["\'][^"\']*(?:subject|main-verb|complement|auxiliary|not|question-word|second-verb|tense-text)[^"\]*["\']'
            
            # Find all <li> blocks in example pages
            li_matches = re.finditer(r'<li[^>]*>(.*?)</li>', content, re.DOTALL | re.IGNORECASE)
            for match in li_matches:
                li_content = match.group(1)
                
                # Extract text from semantic spans within li
                # We use a pattern that matches the tag and captures content until the closing span
                parts = re.findall(rf'<span[^>]*{class_pattern}[^>]*>(.*?)</span>', li_content, re.DOTALL | re.IGNORECASE)
                
                if parts:
                    clean_parts = []
                    for p in parts:
                        # Remove nested tags and normalize whitespace (important for multiline spans)
                        clean_p = re.sub(r'<[^>]+>', '', p)
                        clean_p = " ".join(clean_p.split())
                        if clean_p:
                            clean_parts.append(html.unescape(clean_p))
                    
                    sentence = " ".join(clean_parts)
                    
                    # Clean up spacing around punctuation
                    sentence = re.sub(r'\s+([?.!,])', r'\1', sentence)
                    
                    # Check for trailing punctuation in full li content
                    full_text = re.sub(r'<[^>]+>', '', li_content).strip()
                    if full_text.endswith('.') and not sentence.endswith('.'):
                        sentence += '.'
                    elif full_text.endswith('?') and not sentence.endswith('?'):
                        sentence += '?'
                    
                    # Filter out Spanish explanations or very short snippets
                    if sentence and not re.search(r'[áéíóúñ¿¡]', sentence, re.IGNORECASE):
                        if len(sentence.split()) > 1:
                            sentences.append(sentence)
                else:
                    # Fallback for plain text li
                    text = re.sub(r'<[^>]+>', '', li_content).strip()
                    text = html.unescape(" ".join(text.split()))
                    if text and len(text.split()) > 2:
                        if not any(x in text.lower() for x in ['back to', 'click here']):
                            if not re.search(r'[áéíóúñ¿¡]', text, re.IGNORECASE):
                                sentences.append(text)

            # Find all <div> blocks in formula pages (often contain structured examples)
            div_matches = re.finditer(r'<div[^>]*>(.*?)</div>', content, re.DOTALL | re.IGNORECASE)
            for match in div_matches:
                div_content = match.group(1)
                parts = re.findall(rf'<span[^>]*{class_pattern}[^>]*>(.*?)</span>', div_content, re.DOTALL | re.IGNORECASE)
                if len(parts) >= 2:
                    clean_parts = []
                    for p in parts:
                        clean_p = re.sub(r'<[^>]+>', '', p)
                        clean_p = " ".join(clean_p.split())
                        if clean_p:
                            clean_parts.append(html.unescape(clean_p))
                    
                    sentence = " ".join(clean_parts)
                    sentence = re.sub(r'\s+([?.!,])', r'\1', sentence)
                    
                    full_text = re.sub(r'<[^>]+>', '', div_content).strip()
                    if full_text.endswith('.') and not sentence.endswith('.'):
                        sentence += '.'
                    elif full_text.endswith('?') and not sentence.endswith('?'):
                        sentence += '?'
                    
                    if len(sentence.split()) > 1 and not re.search(r'[áéíóúñ¿¡]', sentence, re.IGNORECASE):
                        sentences.append(sentence)

    except Exception as e:
        print(f"Error processing {file_path}: {e}")
    
    return sentences

def main():
    root_dir = "/home/angel/git/molavec/english-html-sheets"
    directories = ['present', 'past', 'future', 'special']
    all_sentences = set()

    for subdir in directories:
        search_path = os.path.join(root_dir, subdir)
        if not os.path.exists(search_path):
            continue
            
        for root, _, files in os.walk(search_path):
            for file in files:
                if file.endswith('.html'):
                    file_path = os.path.join(root, file)
                    print(f"Processing {file_path}...")
                    sentences = extract_sentences_from_file(file_path)
                    for s in sentences:
                        s = s.strip()
                        # Remove leading numbers if any (e.g. "1. I work")
                        s = re.sub(r'^\d+\.\s*', '', s)
                        if s:
                            all_sentences.add(s)

    sorted_sentences = sorted(list(all_sentences))

    output_file = os.path.join(root_dir, "sentences.txt")
    with open(output_file, 'w', encoding='utf-8') as f:
        for sentence in sorted_sentences:
            f.write(f"{sentence}\n")
    
    print(f"Successfully extracted {len(sorted_sentences)} sentences to {output_file}")

if __name__ == "__main__":
    main()

if __name__ == "__main__":
    main()
